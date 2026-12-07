require('dotenv').config();
const express = require('express');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
const db = require('./config/db');
const app = express();

app.use(cors({ origin: process.env.CLIENT_ORIGIN ? process.env.CLIENT_ORIGIN.split(',') : true }));
app.use(express.json({ limit: '1mb' }));
app.use('/api', rateLimit({ windowMs: 15 * 60 * 1000, limit: 300 }));
app.get('/api/health', async (_req, res) => {
  try { await db.query('SELECT 1'); res.json({ status: 'ok', database: 'connected' }); }
  catch { res.status(503).json({ status: 'error', database: 'unavailable' }); }
});
app.use('/api/auth', require('./routes/auth'));
app.use('/api/appliances', require('./routes/appliances'));
app.use('/api/usage', require('./routes/usage'));
app.use('/api/dashboard', require('./routes/dashboard'));
app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ message: 'Server error. Check backend terminal and database configuration.' });
});
const port = process.env.PORT || 5001;

app.listen(port, '0.0.0.0', () => {
  console.log(`API running on port ${port}`);
});