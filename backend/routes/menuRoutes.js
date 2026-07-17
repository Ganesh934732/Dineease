const express = require('express');
const router = express.Router();
const {
  getMenuItems,
  getCategories,
  getMenuItemById,
  recordView,
  toggleBookmark,
  getRecommendations,
  getRecentlyViewed,
  getBookmarks,
  createMenuItem,
  updateMenuItem,
  deleteMenuItem,
} = require('../controllers/menuController');
const { protect, authorize } = require('../middleware/auth');

router.get('/categories', getCategories);
router.get('/recommendations/me', protect, getRecommendations);
router.get('/recently-viewed/me', protect, getRecentlyViewed);
router.get('/bookmarks/me', protect, getBookmarks);

router.get('/', getMenuItems);
router.post('/', protect, authorize('admin'), createMenuItem);
router.get('/:id', getMenuItemById);
router.put('/:id', protect, authorize('admin'), updateMenuItem);
router.delete('/:id', protect, authorize('admin'), deleteMenuItem);

router.post('/:id/view', protect, recordView);
router.post('/:id/bookmark', protect, toggleBookmark);

module.exports = router;
