// src/app.js
const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const apiRouter = require('./routes/api');
const rateLimit = require('express-rate-limit');

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());

// Basic global rate limit
const limiter = rateLimit({
  windowMs: 10 * 1000, // 10s
  max: 200
});
app.use(limiter);

app.use('/api', apiRouter);

app.get('/', (req,res) => res.json({ ok: true, name: 'CrowdSevak Backend' }));

module.exports = app;