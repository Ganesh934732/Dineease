const mongoose = require('mongoose');

const tableSchema = new mongoose.Schema(
  {
    tableNumber: { type: String, required: true, unique: true },
    capacity: { type: Number, required: true },
    status: {
      type: String,
      enum: ['Available', 'Occupied', 'Reserved', 'Maintenance'],
      default: 'Available',
    },
    positionX: { type: Number, default: 0 },
    positionY: { type: Number, default: 0 },
    zone: {
      type: String,
      enum: [
        'Main Dining',
        'VIP Lounge',
        'Family Area',
        'Couple Area',
        'Outdoor Dining',
        'Rooftop',
        'Private Dining',
        'Party Hall',
      ],
      default: 'Main Dining',
    },
    view: { type: String, default: 'Standard View' },
    tableType: { type: String, default: 'Square Table' },
    minimumSpend: { type: Number, default: 0 },
    image: { type: String, default: '' },
    galleryImages: { type: [String], default: [] },
    amenities: { type: [String], default: [] },
    distanceFromEntrance: { type: Number, default: 10 }, // metres
    distanceFromKitchen: { type: Number, default: 10 }, // metres
  },
  { timestamps: true }
);

module.exports = mongoose.model('Table', tableSchema);
