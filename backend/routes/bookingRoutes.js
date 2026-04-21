const express = require('express');
const router = express.Router();
const Booking = require('../models/Booking');

// BOOK SEAT
router.post('/book', async (req, res) => {
  try {
    const { userEmail, seatNumber } = req.body;

    // check if seat already booked
    const existing = await Booking.findOne({ seatNumber });

    if (existing) {
      return res.status(400).json({ message: "Seat already booked ❌" });
    }

    const newBooking = new Booking({
      userEmail,
      seatNumber
    });

    await newBooking.save();

    res.status(201).json({ message: "Seat booked successfully 🎉" });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;