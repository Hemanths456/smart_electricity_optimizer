const router = require('express').Router();
const db = require('../config/db');
const { authenticate } = require('../middleware/auth');
router.use(authenticate);

router.get('/', async (req, res, next) => {
  try {
    const month = /^\d{4}-\d{2}$/.test(req.query.month || '') ? req.query.month : new Date().toISOString().slice(0, 7);
    const [rows] = await db.execute(
      'SELECT id, usage_date, units_kwh, amount, note FROM usage_records WHERE user_id = ? AND DATE_FORMAT(usage_date, "%Y-%m") = ? ORDER BY usage_date',
      [req.user.id, month]
    );
    res.json(rows);
  } catch (e) { next(e); }
});

router.post('/', async (req, res, next) => {
  try {
    const { usage_date, units_kwh, amount, note } = req.body;
    const units = Number(units_kwh), bill = Number(amount || 0);
    if (!usage_date || !Number.isFinite(units) || units < 0 || !Number.isFinite(bill) || bill < 0)
      return res.status(400).json({ message: 'Enter a valid date, units and amount.' });
    const [result] = await db.execute(
      'INSERT INTO usage_records (user_id, usage_date, units_kwh, amount, note) VALUES (?, ?, ?, ?, ?)',
      [req.user.id, usage_date, units, bill, note || null]
    );
    res.status(201).json({ id: result.insertId, message: 'Usage record saved.' });
  } catch (e) { next(e); }
});
module.exports = router;
