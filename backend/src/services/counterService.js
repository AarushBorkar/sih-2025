// src/services/counterService.js
const pool = require('../config/db');
const { allow } = require('../middlewares/rateLimiter');
const { SOCKET_EVENTS } = require('../utils/constants');

const CAPACITY_WARNING_THRESHOLD = Number(process.env.CAPACITY_WARNING_THRESHOLD || 90);

async function getCounterBySlug(slug) {
  const [rows] = await pool.query('SELECT * FROM counters WHERE slug = ? LIMIT 1', [slug]);
  return rows[0];
}

async function incrementCounter(slug, deviceId, io) {
  // rate limit simple
  if (!allow(deviceId)) {
    const err = new Error('Too many requests - slow down');
    err.status = 429;
    throw err;
  }

  // Use transaction to avoid race conditions
  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();

    // select for update
    const [rows] = await conn.query('SELECT * FROM counters WHERE slug = ? FOR UPDATE', [slug]);
    if (rows.length === 0) {
      // create default counter if not exists
      const [ins] = await conn.query(
        'INSERT INTO counters (slug, name, current_count, capacity) VALUES (?, ?, 1, 100)',
        [slug, slug]
      );
      const created = { id: ins.insertId, slug, name: slug, current_count: 1, capacity: 100 };
      await conn.commit();

      // emit socket event
      if (io) io.emit(SOCKET_EVENTS.COUNTER_UPDATED, created);
      return created;
    }

    const counter = rows[0];
    const newCount = Number(counter.current_count) + 1;
    await conn.query('UPDATE counters SET current_count = ? WHERE id = ?', [newCount, counter.id]);

    await conn.commit();

    const updated = { ...counter, current_count: newCount };

    // emit socket event
    if (io) io.emit(SOCKET_EVENTS.COUNTER_UPDATED, updated);

    // check capacity threshold
    const percent = (newCount / counter.capacity) * 100;
    if (percent >= CAPACITY_WARNING_THRESHOLD && io) {
      io.emit(SOCKET_EVENTS.CAPACITY_WARNING, {
        slug: counter.slug,
        name: counter.name,
        current_count: newCount,
        capacity: counter.capacity,
        percent: Math.round(percent)
      });
    }

    return updated;
  } catch (err) {
    await conn.rollback();
    throw err;
  } finally {
    conn.release();
  }
}

module.exports = {
  incrementCounter,
  getCounterBySlug
};