// src/controllers/counterController.js
const counterService = require('../services/counterService');

exports.increment = async (req, res) => {
  try {
    const { slug, deviceId } = req.body;
    const result = await counterService.incrementCounter(slug, deviceId, req.app.get('io'));
    res.json({ ok: true, data: result });
  } catch (err) {
    console.error('increment error', err);
    res.status(err.status || 500).json({ ok: false, error: err.message || 'Server error' });
  }
};

exports.getCounter = async (req, res) => {
  try {
    const { slug } = req.params;
    const row = await counterService.getCounterBySlug(slug);
    if (!row) return res.status(404).json({ ok:false, error: 'counter not found' });
    res.json({ ok:true, data: row });
  } catch (err) {
    console.error('getCounter error', err);
    res.status(500).json({ ok:false, error: 'Server error' });
  }
};