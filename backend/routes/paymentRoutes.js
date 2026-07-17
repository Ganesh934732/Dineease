const express = require('express');
const router = express.Router();
const { processPayment, getMyPayments, refundPayment } = require('../controllers/paymentController');
const { protect, authorize } = require('../middleware/auth');

router.post('/', protect, processPayment);
router.get('/my', protect, getMyPayments);
router.post('/:id/refund', protect, authorize('admin'), refundPayment);

module.exports = router;
