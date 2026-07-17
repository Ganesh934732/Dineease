const Order = require('../models/Order');
const User = require('../models/User');

// @route POST /api/orders
const createOrder = async (req, res) => {
  try {
    const { items, reservation, isPreOrder, paymentMethod } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ message: 'Cart is empty' });
    }

    const totalAmount = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

    const order = await Order.create({
      user: req.user._id,
      reservation,
      items,
      totalAmount,
      isPreOrder: isPreOrder !== undefined ? isPreOrder : true,
      paymentMethod,
      paymentStatus: 'Pending',
      orderStatus: 'Placed',
    });

    // Track items for recommendations (loyalty points awarded on payment)
    const user = await User.findById(req.user._id);
    const menuIds = items.map((i) => i.menuItem);
    user.previousOrderItems.push(...menuIds);
    user.previousOrderItems = user.previousOrderItems.slice(-50);
    await user.save();

    res.status(201).json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @route GET /api/orders/my
const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id })
      .populate('items.menuItem', 'name image')
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @route GET /api/orders/:id -- live order tracking
const getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate('items.menuItem', 'name image');
    if (!order) return res.status(404).json({ message: 'Order not found' });

    if (
      req.user.role === 'customer' &&
      order.user.toString() !== req.user._id.toString()
    ) {
      return res.status(403).json({ message: 'Not authorized to view this order' });
    }

    res.json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ---------- KITCHEN / WAITER ----------

// @route GET /api/orders (admin/kitchen/waiter) -- incoming orders dashboard
const getAllOrders = async (req, res) => {
  try {
    const { status } = req.query;
    const filter = {};
    if (status) filter.orderStatus = status;
    else filter.orderStatus = { $in: ['Placed', 'Preparing', 'Ready'] };

    const orders = await Order.find(filter)
      .populate('user', 'fullName')
      .populate({ path: 'reservation', populate: { path: 'table' } })
      .populate('items.menuItem', 'name image')
      .sort({ createdAt: 1 });

    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @route PUT /api/orders/:id/status -- overall order status (e.g. mark Completed)
const updateOrderStatus = async (req, res) => {
  try {
    const { orderStatus } = req.body;
    const order = await Order.findByIdAndUpdate(req.params.id, { orderStatus }, { new: true });
    if (!order) return res.status(404).json({ message: 'Order not found' });

    if (req.io) req.io.emit('orderStatusUpdate', order);

    res.json(order);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @route PUT /api/orders/:orderId/items/:itemId/status -- per-item kitchen status
const updateOrderItemStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const order = await Order.findById(req.params.orderId);
    if (!order) return res.status(404).json({ message: 'Order not found' });

    const item = order.items.find((i) => i._id.toString() === req.params.itemId);
    if (!item) return res.status(404).json({ message: 'Item not found' });

    item.status = status;

    // derive overall order status from item statuses
    const statuses = order.items.map((i) => i.status);
    if (statuses.every((s) => s === 'Served')) order.orderStatus = 'Served';
    else if (statuses.every((s) => s === 'Ready' || s === 'Served')) order.orderStatus = 'Ready';
    else if (statuses.some((s) => ['Preparing', 'Cooking'].includes(s))) order.orderStatus = 'Preparing';

    await order.save();

    if (req.io) {
      req.io.emit('orderItemUpdate', { orderId: order._id, item, orderStatus: order.orderStatus });
    }

    res.json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createOrder,
  getMyOrders,
  getOrderById,
  getAllOrders,
  updateOrderStatus,
  updateOrderItemStatus,
};
