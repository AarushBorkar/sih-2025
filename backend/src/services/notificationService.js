// src/services/notificationService.js
const pool = require('../config/db');

/**
 * Log notification in DB and optionally send push via Expo/FCM later.
 * For now we just save to notifications table and return.
 */
async function logNotification(type, payload) {
  await pool.query('INSERT INTO notifications (type, payload) VALUES (?, ?)', [type, JSON.stringify(payload)]);
  return true;
}

module.exports = { logNotification };