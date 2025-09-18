// src/services/sosService.js
const pool = require('../config/db');
const { SOCKET_EVENTS } = require('../utils/constants');

async function createSOS(payload, io) {
  const { user_name, phone, location, message } = payload;
  const [res] = await pool.query(
    'INSERT INTO sos_events (user_name, phone, location, message) VALUES (?, ?, ?, ?)',
    [user_name || null, phone || null, location || null, message || null]
  );
  const [rows] = await pool.query('SELECT * FROM sos_events WHERE id = ?', [res.insertId]);
  const created = rows[0];

  // emit socket notification for authority portal
  if (io) io.emit(SOCKET_EVENTS.SOS_CREATED, created);

  return created;
}

async function listSOS() {
  const [rows] = await pool.query('SELECT * FROM sos_events ORDER BY created_at DESC LIMIT 200');
  return rows;
}

module.exports = { createSOS, listSOS };