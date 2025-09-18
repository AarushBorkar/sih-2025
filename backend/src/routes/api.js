// src/routes/api.js
const express = require('express');
const router = express.Router();
const { body, param } = require('express-validator');

const counterController = require('../controllers/counterController');
const sosController = require('../controllers/sosController');
const bookingController = require('../controllers/bookingController');
const validation = require('../middlewares/validation');

// Counter routes
router.post(
  '/counter/increment',
  [
    body('slug').isString().notEmpty(),
    body('deviceId').optional().isString() // used for rate-limiting per device
  ],
  validation,
  counterController.increment
);

router.get('/counter/:slug', counterController.getCounter);

// SOS
router.post(
  '/sos',
  [
    body('user_name').optional().isString(),
    body('phone').optional().isString(),
    body('location').optional().isString(),
    body('message').optional().isString()
  ],
  validation,
  sosController.createSOS
);

router.get('/sos', sosController.listSOS);

// Bookings
router.post(
  '/bookings',
  [
    body('name').isString().notEmpty(),
    body('phone').optional().isString(),
    body('email').optional().isEmail(),
    body('party_size').optional().isInt({ min:1 }),
    body('slot_datetime').isISO8601()
  ],
  validation,
  bookingController.createBooking
);

router.get('/bookings', bookingController.listBookings);

module.exports = router;