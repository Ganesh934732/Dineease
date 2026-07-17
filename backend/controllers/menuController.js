const MenuItem = require('../models/MenuItem');
const User = require('../models/User');

// @route GET /api/menu?category=Veg&search=paneer
const getMenuItems = async (req, res) => {
  try {
    const { category, search, subCategory } = req.query;
    const filter = {};
    if (category) filter.category = category;
    if (subCategory) filter.subCategory = subCategory;
    if (search) filter.name = { $regex: search, $options: 'i' };

    const items = await MenuItem.find(filter).sort({ pageOrder: 1, createdAt: 1 });
    res.json(items);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @route GET /api/menu/categories
const getCategories = async (req, res) => {
  try {
    const categories = await MenuItem.aggregate([
      { $group: { _id: '$category', count: { $sum: 1 } } },
      { $sort: { _id: 1 } },
    ]);
    res.json(categories);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @route GET /api/menu/:id
const getMenuItemById = async (req, res) => {
  try {
    const item = await MenuItem.findById(req.params.id);
    if (!item) return res.status(404).json({ message: 'Menu item not found' });
    res.json(item);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @route POST /api/menu/:id/view -- track recently viewed pages
const recordView = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    const idStr = req.params.id;

    const exists = await MenuItem.exists({ _id: idStr });
    if (!exists) return res.status(404).json({ message: 'Menu item not found' });

    user.recentlyViewed = user.recentlyViewed.filter((id) => id.toString() !== idStr);
    user.recentlyViewed.unshift(idStr);
    user.recentlyViewed = user.recentlyViewed.slice(0, 10);
    await user.save();
    res.json({ message: 'Recorded', recentlyViewed: user.recentlyViewed });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @route POST /api/menu/:id/bookmark -- toggle bookmark
const toggleBookmark = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    const idStr = req.params.id;

    const exists = user.bookmarks.some((b) => b.toString() === idStr);
    if (exists) {
      user.bookmarks = user.bookmarks.filter((b) => b.toString() !== idStr);
    } else {
      user.bookmarks.push(idStr);
    }
    await user.save();
    res.json({ bookmarked: !exists, bookmarks: user.bookmarks });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @route GET /api/menu/recommendations/me
const getRecommendations = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).populate('previousOrderItems');
    const categories = [...new Set(user.previousOrderItems.map((i) => i.category))];

    let recs;
    if (categories.length > 0) {
      recs = await MenuItem.find({
        category: { $in: categories },
        _id: { $nin: user.previousOrderItems.map((i) => i._id) },
      }).limit(6);

      if (recs.length === 0) {
        recs = await MenuItem.find({ isChefRecommended: true }).limit(6);
      }
    } else {
      recs = await MenuItem.find({ isChefRecommended: true }).limit(6);
    }
    res.json(recs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @route GET /api/menu/recently-viewed/me
const getRecentlyViewed = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).populate('recentlyViewed');
    res.json(user.recentlyViewed);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @route GET /api/menu/bookmarks/me
const getBookmarks = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).populate('bookmarks');
    res.json(user.bookmarks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ---------- ADMIN: Menu Management ----------

// @route POST /api/menu
const createMenuItem = async (req, res) => {
  try {
    const item = await MenuItem.create(req.body);
    res.status(201).json(item);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @route PUT /api/menu/:id
const updateMenuItem = async (req, res) => {
  try {
    const item = await MenuItem.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!item) return res.status(404).json({ message: 'Menu item not found' });
    res.json(item);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @route DELETE /api/menu/:id
const deleteMenuItem = async (req, res) => {
  try {
    const item = await MenuItem.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ message: 'Menu item not found' });
    res.json({ message: 'Menu item deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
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
};
