const mongoose = require('mongoose');

const reservationSchema = new mongoose.Schema(
  {
    reservationId: { type: String, required: true, unique: true },
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    table: { type: mongoose.Schema.Types.ObjectId, ref: 'Table', required: true },
    date: { type: String, required: true },
    time: { type: String, required: true },
    guests: { type: Number, required: true },
    specialRequests: { type: String, default: '' },
    status: {
      type: String,
      enum: ['Pending', 'Confirmed', 'Rejected', 'Rescheduled', 'Completed', 'Cancelled'],
      default: 'Pending',
    },
    qrCode: { type: String },
    arrived: { type: Boolean, default: false },
    servingPreference: {
      type: String,
      enum: ['Serve Immediately', 'Serve After Arrival', 'Serve Course Wise', 'Serve At Specific Time'],
      default: 'Serve After Arrival',
    },
    servingTime: { type: String, default: '' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Reservation', reservationSchema);
