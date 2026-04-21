const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  userEmail: String,
  seatNumber: Number
});

module.exports = mongoose.model('Booking', bookingSchema);