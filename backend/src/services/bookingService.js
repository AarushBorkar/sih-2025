// src/services/bookingService.js
const pool = require('../config/db');
const { SOCKET_EVENTS } = require('../utils/constants');

async function createBooking(payload, io) {
  const { name, phone, email, party_size, slot_datetime } = payload;
  const [result] = await pool.query(
    `INSERT INTO bookings (name, phone, email, party_size, slot_datetime)
     VALUES (?, ?, ?, ?, ?)`,
    [name, phone || null, email || null, party_size || 1, slot_datetime]
  );

  const [rows] = await pool.query('SELECT * FROM bookings WHERE id = ?', [result.insertId]);
  const booking = rows[0];

  // emit socket event
  if (io) io.emit(SOCKET_EVENTS.BOOKING_CREATED, booking);
  return booking;
}

async function listBookings({ status, from, to, page = 1, per_page = 50 } = {}) {
  const params = [];
  let where = 'WHERE 1=1';

  if (status) {
    where += ' AND status = ?';
    params.push(status);
  }
  if (from) {
    where += ' AND slot_datetime >= ?';
    params.push(from);
  }
  if (to) {
    where += ' AND slot_datetime <= ?';
    params.push(to);
  }

  const offset = (page - 1) * per_page;
  params.push(Number(per_page), Number(offset));

  const [rows] = await pool.query(
    `SELECT * FROM bookings ${where} ORDER BY created_at DESC LIMIT ? OFFSET ?`,
    params
  );
  return rows;
}

module.exports = { createBooking, listBookings };