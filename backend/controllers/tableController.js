const Table = require('../models/Table');

// @route GET /api/tables
const getTables = async (req, res) => {
  try {
    const tables = await Table.find().sort({ tableNumber: 1 });
    res.json(tables);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @route GET /api/tables/availability?date=&time=&guests=
// For now returns live status; date/time-based booking conflicts handled via Reservation status
const getAvailability = async (req, res) => {
  try {
    const { guests } = req.query;
    const filter = {};
    if (guests) filter.capacity = { $gte: Number(guests) };
    const tables = await Table.find(filter).sort({ tableNumber: 1 });
    res.json(tables);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @route POST /api/tables
const createTable = async (req, res) => {
  try {
    const table = await Table.create(req.body);
    res.status(201).json(table);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @route PUT /api/tables/:id
const updateTable = async (req, res) => {
  try {
    const table = await Table.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!table) return res.status(404).json({ message: 'Table not found' });

    if (req.io) {
      req.io.emit('tableUpdate', table);
    }

    res.json(table);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @route DELETE /api/tables/:id
const deleteTable = async (req, res) => {
  try {
    const table = await Table.findByIdAndDelete(req.params.id);
    if (!table) return res.status(404).json({ message: 'Table not found' });
    res.json({ message: 'Table deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getTables, getAvailability, createTable, updateTable, deleteTable };
