// src/controllers/bookingController.js
const bookingService = require('../services/bookingService');

exports.createBooking = async (req, res) => {
  try {
    const booking = await bookingService.createBooking(req.body, req.app.get('io'));
    res.json({ ok:true, data: booking });
  } catch (err) {
    console.error('createBooking error', err);
    res.status(500).json({ ok:false, error: err.message || 'Server error' });
  }
};

exports.listBookings = async (req, res) => {
  try {
    const list = await bookingService.listBookings(req.query);
    res.json({ ok:true, data: list });
  } catch (err) {
    console.error('listBookings error', err);
    res.status(500).json({ ok:false, error: err.message || 'Server error' });
  }
};