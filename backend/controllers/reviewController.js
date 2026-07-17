const Review = require('../models/Review');

// @route POST /api/reviews
const createReview = async (req, res) => {
  try {
    const { reservation, foodQuality, service, ambience, cleanliness, valueForMoney, comment } = req.body;

    if (![foodQuality, service, ambience, cleanliness, valueForMoney].every((v) => v >= 1 && v <= 5)) {
      return res.status(400).json({ message: 'All rating categories must be between 1 and 5' });
    }

    const review = await Review.create({
      user: req.user._id,
      reservation,
      foodQuality,
      service,
      ambience,
      cleanliness,
      valueForMoney,
      comment,
    });

    res.status(201).json(review);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @route GET /api/reviews
const getAllReviews = async (req, res) => {
  try {
    const reviews = await Review.find().populate('user', 'fullName').sort({ createdAt: -1 }).limit(50);
    res.json(reviews);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @route GET /api/reviews/my
const getMyReviews = async (req, res) => {
  try {
    const reviews = await Review.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(reviews);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createReview, getAllReviews, getMyReviews };
