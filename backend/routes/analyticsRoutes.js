const express = require('express');
const router = express.Router();
const {
  getRevenueReport,
  getTopDishes,
  getPeakHours,
  getTableUtilization,
  getOverview,
  predictWaitTime,
  getOrderStatusBreakdown,
  getCategorySales,
} = require('../controllers/analyticsController');
const { protect, authorize } = require('../middleware/auth');

router.get('/wait-time', predictWaitTime);

router.use(protect, authorize('admin'));
router.get('/overview', getOverview);
router.get('/revenue', getRevenueReport);
router.get('/top-dishes', getTopDishes);
router.get('/peak-hours', getPeakHours);
router.get('/table-utilization', getTableUtilization);
router.get('/order-status', getOrderStatusBreakdown);
router.get('/category-sales', getCategorySales);

module.exports = router;
