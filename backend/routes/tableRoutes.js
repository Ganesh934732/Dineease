const express = require('express');
const router = express.Router();
const { getTables, createTable, updateTable, deleteTable, getAvailability } = require('../controllers/tableController');
const { protect, authorize } = require('../middleware/auth');

router.get('/', getTables);
router.get('/availability', getAvailability);
router.post('/', protect, authorize('admin'), createTable);
router.put('/:id', protect, authorize('admin', 'waiter'), updateTable);
router.delete('/:id', protect, authorize('admin'), deleteTable);

module.exports = router;
