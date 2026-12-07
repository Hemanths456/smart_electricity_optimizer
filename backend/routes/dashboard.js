const router = require('express').Router();
const db = require('../config/db');
const { authenticate } = require('../middleware/auth');
router.use(authenticate);

router.get('/summary', async (req, res, next) => {
  try {
    const [appliances] = await db.execute('SELECT watts, quantity, hours_per_day FROM appliances WHERE user_id = ?', [req.user.id]);
    const daily = appliances.reduce((sum, a) => sum + (Number(a.watts) * a.quantity * Number(a.hours_per_day) / 1000), 0);
    const monthly = daily * 30;
    const [records] = await db.execute(
      'SELECT COALESCE(SUM(units_kwh),0) AS units, COALESCE(SUM(amount),0) AS amount FROM usage_records WHERE user_id = ? AND usage_date >= DATE_FORMAT(CURDATE(), "%Y-%m-01")',
      [req.user.id]
    );
    const [count] = await db.execute('SELECT COUNT(*) AS total FROM appliances WHERE user_id = ?', [req.user.id]);
    res.json({ dailyKwh: Number(daily.toFixed(2)), estimatedMonthlyKwh: Number(monthly.toFixed(2)), estimatedMonthlyBill: Number((monthly * 7).toFixed(2)), applianceCount: count[0].total, recordedUnits: Number(records[0].units), recordedAmount: Number(records[0].amount) });
  } catch (e) { next(e); }
});
module.exports = router;
