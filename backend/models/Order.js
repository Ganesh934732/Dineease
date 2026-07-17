const mongoose = require('mongoose');

const orderItemSchema = new mongoose.Schema({
  menuItem: { type: mongoose.Schema.Types.ObjectId, ref: 'MenuItem', required: true },
  name: { type: String, required: true },
  quantity: { type: Number, required: true, default: 1 },
  price: { type: Number, required: true },
  specialInstructions: { type: String, default: '' },
  status: {
    type: String,
    enum: ['Pending', 'Preparing', 'Cooking', 'Ready', 'Served'],
    default: 'Pending',
  },
});

const orderSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    reservation: { type: mongoose.Schema.Types.ObjectId, ref: 'Reservation' },
    items: [orderItemSchema],
    totalAmount: { type: Number, required: true },
    isPreOrder: { type: Boolean, default: true },
    paymentStatus: { type: String, enum: ['Pending', 'Paid', 'Refunded'], default: 'Pending' },
    paymentMethod: { type: String, default: '' },
    orderStatus: {
      type: String,
      enum: ['Placed', 'Preparing', 'Ready', 'Served', 'Completed', 'Cancelled'],
      default: 'Placed',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Order', orderSchema);
