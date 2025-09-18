// src/middlewares/rateLimiter.js
const requestMap = new Map();

// allow 1 press per X milliseconds per deviceId
const WAIT_MS = 3000;

function allow(deviceId) {
  if (!deviceId) return true; // unknown device => allow, but you may restrict by IP in production

  const last = requestMap.get(deviceId);
  const now = Date.now();
  if (last && now - last < WAIT_MS) {
    return false;
  }
  requestMap.set(deviceId, now);
  return true;
}

module.exports = { allow };