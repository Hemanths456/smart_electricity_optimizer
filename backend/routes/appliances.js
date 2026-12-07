const router = require('express').Router();
const db = require('../config/db');
const { authenticate } = require('../middleware/auth');
router.use(authenticate);

router.get('/', async (req, res, next) => {
  try {
    const [rows] = await db.execute('SELECT * FROM appliances WHERE user_id = ? ORDER BY created_at DESC', [req.user.id]);
    res.json(rows);
  } catch (e) { next(e); }
});

router.post('/', async (req, res, next) => {
  try {
    const { name, category, watts, quantity, hours_per_day } = req.body;
    const w = Number(watts), q = Number(quantity), h = Number(hours_per_day);
    if (!name || !Number.isFinite(w) || w <= 0 || !Number.isInteger(q) || q < 1 || !Number.isFinite(h) || h < 0 || h > 24)
      return res.status(400).json({ message: 'Enter valid appliance details. Hours must be between 0 and 24.' });
    const [result] = await db.execute(
      'INSERT INTO appliances (user_id, name, category, watts, quantity, hours_per_day) VALUES (?, ?, ?, ?, ?, ?)',
      [req.user.id, name.trim(), category || 'Other', w, q, h]
    );
    const [rows] = await db.execute('SELECT * FROM appliances WHERE id = ?', [result.insertId]);
    res.status(201).json(rows[0]);
  } catch (e) { next(e); }
});

router.delete('/:id', async (req, res, next) => {
  try {
    const [result] = await db.execute('DELETE FROM appliances WHERE id = ? AND user_id = ?', [req.params.id, req.user.id]);
    if (!result.affectedRows) return res.status(404).json({ message: 'Appliance not found.' });
    res.json({ message: 'Appliance deleted.' });
  } catch (e) { next(e); }
});
module.exports = router;
