const mongoose = require('mongoose');

const menuItemSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    category: {
      type: String,
      required: true,
      enum: [
        'Veg',
        'Non-Veg',
        'Main Course',
        'Desserts',
        'Beverages',
        'Combos',
        "Chef's Special",
        'Seasonal Specials',
      ],
      index: true,
    },
    subCategory: { type: String, default: 'Starters' }, // e.g. Starters, Soups, Biryani
    image: { type: String, required: true },
    specialty: { type: String, required: true }, // short paragraph
    ingredients: [{ type: String, required: true }],
    preparationTime: { type: Number, required: true }, // minutes
    origin: { type: String, required: true },
    spiceLevel: {
      type: String,
      enum: ['Mild', 'Medium', 'Hot'],
      default: 'Mild',
    },
    calories: { type: Number, required: true },
    isChefRecommended: { type: Boolean, default: false },
    dietaryInfo: [
      {
        type: String,
        enum: ['Vegetarian', 'Vegan', 'Gluten Free', 'Contains Nuts', 'Non-Vegetarian', 'Dairy Free'],
      },
    ],
    price: { type: Number, required: true },
    availability: { type: Boolean, default: true },
    pageOrder: { type: Number, default: 0 }, // ordering within category/book
  },
  { timestamps: true }
);

menuItemSchema.index({ category: 1, pageOrder: 1 });

module.exports = mongoose.model('MenuItem', menuItemSchema);
