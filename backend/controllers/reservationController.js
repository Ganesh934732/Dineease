const QRCode = require('qrcode');
const Reservation = require('../models/Reservation');
const Table = require('../models/Table');

// @route POST /api/reservations
const createReservation = async (req, res) => {
  try {
    const { tableId, date, time, guests, specialRequests, servingPreference, servingTime } = req.body;

    if (!tableId || !date || !time || !guests) {
      return res.status(400).json({ message: 'tableId, date, time and guests are required' });
    }

    const table = await Table.findById(tableId);
    if (!table) return res.status(404).json({ message: 'Table not found' });
    if (table.status !== 'Available') {
      return res.status(400).json({ message: 'Selected table is not available' });
    }
    if (guests > table.capacity) {
      return res.status(400).json({ message: `Table capacity is ${table.capacity}, exceeds requested guests` });
    }

    const reservationId = `RSV-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const qrData = JSON.stringify({ reservationId, tableId, date, time });
    const qrCode = await QRCode.toDataURL(qrData);

    const reservation = await Reservation.create({
      reservationId,
      user: req.user._id,
      table: tableId,
      date,
      time,
      guests,
      specialRequests,
      servingPreference,
      servingTime,
      qrCode,
      status: 'Pending',
    });

    table.status = 'Reserved';
    await table.save();

    if (req.io) {
      req.io.emit('tableUpdate', table);
      req.io.to('admin').emit('newReservation', reservation);
    }

    res.status(201).json(reservation);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @route GET /api/reservations/my
const getMyReservations = async (req, res) => {
  try {
    const reservations = await Reservation.find({ user: req.user._id })
      .populate('table')
      .sort({ createdAt: -1 });
    res.json(reservations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @route GET /api/reservations (admin/waiter)
const getAllReservations = async (req, res) => {
  try {
    const reservations = await Reservation.find()
      .populate('user', 'fullName email phone')
      .populate('table')
      .sort({ createdAt: -1 });
    res.json(reservations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @route PUT /api/reservations/:id (approve/reject/reschedule - admin)
const updateReservation = async (req, res) => {
  try {
    const reservation = await Reservation.findById(req.params.id).populate('table');
    if (!reservation) return res.status(404).json({ message: 'Reservation not found' });

    const { status, date, time, guests, specialRequests, servingPreference, servingTime } = req.body;

    if (status) reservation.status = status;
    if (date) reservation.date = date;
    if (time) reservation.time = time;
    if (guests) reservation.guests = guests;
    if (specialRequests !== undefined) reservation.specialRequests = specialRequests;
    if (servingPreference) reservation.servingPreference = servingPreference;
    if (servingTime !== undefined) reservation.servingTime = servingTime;

    // free up the table if rejected/cancelled
    if (status === 'Rejected' || status === 'Cancelled') {
      const table = await Table.findById(reservation.table._id);
      if (table) {
        table.status = 'Available';
        await table.save();
        if (req.io) req.io.emit('tableUpdate', table);
      }
    }

    await reservation.save();
    res.json(reservation);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @route POST /api/reservations/:id/checkin -- QR check-in
const checkInReservation = async (req, res) => {
  try {
    const reservation = await Reservation.findById(req.params.id).populate('table');
    if (!reservation) return res.status(404).json({ message: 'Reservation not found' });

    reservation.arrived = true;
    await reservation.save();

    reservation.table.status = 'Occupied';
    await reservation.table.save();

    if (req.io) {
      req.io.emit('tableUpdate', reservation.table);
      req.io.to('kitchen').emit('customerArrived', reservation);
    }

    res.json({ message: 'Checked in successfully', reservation });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createReservation,
  getMyReservations,
  getAllReservations,
  updateReservation,
  checkInReservation,
};
