const express = require('express');
const router = express.Router();
const {
  createOrder,
  getMyOrders,
  getOrderById,
  getAllOrders,
  updateOrderStatus,
  updateOrderItemStatus,
} = require('../controllers/orderController');
const { protect, authorize } = require('../middleware/auth');

router.post('/', protect, createOrder);
router.get('/my', protect, getMyOrders);

router.get('/', protect, authorize('admin', 'kitchen', 'waiter'), getAllOrders);
router.get('/:id', protect, getOrderById);
router.put('/:id/status', protect, authorize('admin', 'kitchen', 'waiter'), updateOrderStatus);
router.put('/:orderId/items/:itemId/status', protect, authorize('admin', 'kitchen', 'waiter'), updateOrderItemStatus);

module.exports = router;
