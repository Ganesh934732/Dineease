const Order = require('../models/Order');
const Reservation = require('../models/Reservation');
const User = require('../models/User');

// @route POST /api/payments
// Simulates a payment gateway (Razorpay placeholder).
// Marks the order as Paid, awards loyalty points, and -- if the order is
// linked to a reservation -- confirms that reservation (the reservation is
// only "complete" once payment for the pre-order succeeds).
const processPayment = async (req, res) => {
  try {
    const { orderId, method, amount } = req.body;

    if (!orderId || !method || !amount) {
      return res.status(400).json({ message: 'orderId, method and amount are required' });
    }

    const order = await Order.findById(orderId);
    if (!order) return res.status(404).json({ message: 'Order not found' });

    if (order.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized for this order' });
    }

    if (order.paymentStatus === 'Paid') {
      return res.status(400).json({ message: 'Order has already been paid' });
    }

    // Simulated gateway success
    order.paymentStatus = 'Paid';
    order.paymentMethod = method;
    await order.save();

    // Award loyalty points now that payment succeeded
    const user = await User.findById(req.user._id);
    user.loyaltyPoints += Math.floor(order.totalAmount / 10);
    await user.save();

    // Confirm the linked reservation -- reservation is only complete once paid
    let reservation = null;
    if (order.reservation) {
      reservation = await Reservation.findById(order.reservation);
      if (reservation && reservation.status === 'Pending') {
        reservation.status = 'Confirmed';
        await reservation.save();
      }
    }

    if (req.io) {
      req.io.to('kitchen').emit('newOrder', order);
      req.io.to('waiter').emit('newOrder', order);
      if (reservation) req.io.to('admin').emit('reservationConfirmed', reservation);
    }

    res.json({
      success: true,
      transactionId: `TXN-${Date.now()}`,
      order,
      reservation,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @route GET /api/payments/my
const getMyPayments = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id, paymentStatus: { $ne: 'Pending' } })
      .select('totalAmount paymentStatus paymentMethod createdAt')
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @route POST /api/payments/:id/refund (admin)
const refundPayment = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: 'Order not found' });

    if (order.paymentStatus !== 'Paid') {
      return res.status(400).json({ message: 'Only paid orders can be refunded' });
    }

    order.paymentStatus = 'Refunded';
    order.orderStatus = 'Cancelled';
    await order.save();

    res.json({ message: 'Refund processed', order });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { processPayment, getMyPayments, refundPayment };
