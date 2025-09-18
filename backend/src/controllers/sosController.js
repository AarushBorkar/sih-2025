// src/controllers/sosController.js
const sosService = require('../services/sosService');

exports.createSOS = async (req, res) => {
  try {
    const payload = await sosService.createSOS(req.body, req.app.get('io'));
    res.json({ ok: true, data: payload });
  } catch (err) {
    console.error('createSOS error', err);
    res.status(500).json({ ok:false, error: err.message || 'Server error' });
  }
};

exports.listSOS = async (req, res) => {
  try {
    const list = await sosService.listSOS();
    res.json({ ok:true, data: list });
  } catch (err) {
    console.error('listSOS error', err);
    res.status(500).json({ ok:false, error: 'Server error' });
  }
};