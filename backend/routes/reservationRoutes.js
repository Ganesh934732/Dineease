const express = require('express');
const router = express.Router();
const {
  createReservation,
  getMyReservations,
  getAllReservations,
  updateReservation,
  checkInReservation,
} = require('../controllers/reservationController');
const { protect, authorize } = require('../middleware/auth');

router.post('/', protect, createReservation);
router.get('/my', protect, getMyReservations);
router.get('/', protect, authorize('admin', 'waiter'), getAllReservations);
router.put('/:id', protect, authorize('admin'), updateReservation);
router.post('/:id/checkin', protect, authorize('admin', 'waiter'), checkInReservation);

module.exports = router;
