const Order = require('../models/Order');
const Reservation = require('../models/Reservation');
const Table = require('../models/Table');
const MenuItem = require('../models/MenuItem');

// @route GET /api/analytics/overview
const getOverview = async (req, res) => {
  try {
    const [totalOrders, totalReservations, totalTables, revenueAgg, occupiedTables] = await Promise.all([
      Order.countDocuments(),
      Reservation.countDocuments(),
      Table.countDocuments(),
      Order.aggregate([
        { $match: { paymentStatus: 'Paid' } },
        { $group: { _id: null, total: { $sum: '$totalAmount' } } },
      ]),
      Table.countDocuments({ status: 'Occupied' }),
    ]);

    res.json({
      totalOrders,
      totalReservations,
      totalTables,
      occupiedTables,
      totalRevenue: revenueAgg[0]?.total || 0,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @route GET /api/analytics/revenue?range=daily|weekly|monthly
const getRevenueReport = async (req, res) => {
  try {
    const { range = 'daily' } = req.query;

    let groupId;
    if (range === 'monthly') {
      groupId = { year: { $year: '$createdAt' }, month: { $month: '$createdAt' } };
    } else if (range === 'weekly') {
      groupId = { year: { $year: '$createdAt' }, week: { $week: '$createdAt' } };
    } else {
      groupId = {
        year: { $year: '$createdAt' },
        month: { $month: '$createdAt' },
        day: { $dayOfMonth: '$createdAt' },
      };
    }

    const report = await Order.aggregate([
      { $match: { paymentStatus: 'Paid' } },
      { $group: { _id: groupId, revenue: { $sum: '$totalAmount' }, orders: { $sum: 1 } } },
      { $sort: { _id: 1 } },
    ]);

    res.json(report);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @route GET /api/analytics/top-dishes
const getTopDishes = async (req, res) => {
  try {
    const topDishes = await Order.aggregate([
      { $unwind: '$items' },
      {
        $group: {
          _id: '$items.menuItem',
          name: { $first: '$items.name' },
          totalOrdered: { $sum: '$items.quantity' },
          revenue: { $sum: { $multiply: ['$items.price', '$items.quantity'] } },
        },
      },
      { $sort: { totalOrdered: -1 } },
      { $limit: 10 },
    ]);

    res.json(topDishes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @route GET /api/analytics/peak-hours
const getPeakHours = async (req, res) => {
  try {
    const peakHours = await Reservation.aggregate([
      {
        $group: {
          _id: '$time',
          count: { $sum: 1 },
        },
      },
      { $sort: { count: -1 } },
    ]);

    res.json(peakHours);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @route GET /api/analytics/table-utilization
const getTableUtilization = async (req, res) => {
  try {
    const tables = await Table.find();
    const reservationCounts = await Reservation.aggregate([
      { $group: { _id: '$table', count: { $sum: 1 } } },
    ]);

    const countMap = {};
    reservationCounts.forEach((r) => {
      countMap[r._id.toString()] = r.count;
    });

    const utilization = tables.map((t) => ({
      tableNumber: t.tableNumber,
      capacity: t.capacity,
      status: t.status,
      totalReservations: countMap[t._id.toString()] || 0,
    }));

    res.json(utilization);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @route GET /api/analytics/wait-time -- AI Wait Time Prediction (public)
// Simple heuristic model based on currently active orders + occupied tables
const predictWaitTime = async (req, res) => {
  try {
    const [activeOrders, occupiedTables, totalTables] = await Promise.all([
      Order.countDocuments({ orderStatus: { $in: ['Placed', 'Preparing'] } }),
      Table.countDocuments({ status: 'Occupied' }),
      Table.countDocuments(),
    ]);

    const occupancyRatio = totalTables > 0 ? occupiedTables / totalTables : 0;
    const baseWait = 5;
    const estimatedWait = Math.round(baseWait + activeOrders * 1.5 + occupancyRatio * 10);

    res.json({
      estimatedWaitMinutes: estimatedWait,
      activeOrders,
      occupiedTables,
      totalTables,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @route GET /api/analytics/order-status -- breakdown of orders by status (for pie chart)
const getOrderStatusBreakdown = async (req, res) => {
  try {
    const breakdown = await Order.aggregate([
      { $group: { _id: '$orderStatus', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
    ]);
    res.json(breakdown);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @route GET /api/analytics/category-sales -- revenue grouped by menu category (for pie/bar chart)
const getCategorySales = async (req, res) => {
  try {
    const sales = await Order.aggregate([
      { $match: { paymentStatus: 'Paid' } },
      { $unwind: '$items' },
      {
        $lookup: {
          from: 'menuitems',
          localField: 'items.menuItem',
          foreignField: '_id',
          as: 'menuItem',
        },
      },
      { $unwind: { path: '$menuItem', preserveNullAndEmptyArrays: true } },
      {
        $group: {
          _id: { $ifNull: ['$menuItem.category', 'Other'] },
          revenue: { $sum: { $multiply: ['$items.price', '$items.quantity'] } },
          quantity: { $sum: '$items.quantity' },
        },
      },
      { $sort: { revenue: -1 } },
    ]);
    res.json(sales);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getOverview,
  getRevenueReport,
  getTopDishes,
  getPeakHours,
  getTableUtilization,
  predictWaitTime,
  getOrderStatusBreakdown,
  getCategorySales,
};
