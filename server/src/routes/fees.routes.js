const express = require('express');
const { and, asc, eq, inArray } = require('drizzle-orm');
const { db } = require('../config/db');
const { feeCategories } = require('../db/schema');

const router = express.Router();
const validFeeIds = ['development', 'tuition'];

router.get('/', async (req, res) => {
  try {
    // fee_key is a Postgres enum, so ordering by it follows its declaration order (development, tuition).
    const fees = await db.select().from(feeCategories).where(eq(feeCategories.active, true)).orderBy(asc(feeCategories.key));
    res.json({
      success: true,
      fees: fees.map(({ key, name, amount }) => ({ id: key, name, amount })),
      total: fees.reduce((sum, fee) => sum + fee.amount, 0),
    });
  } catch (error) {
    res.status(503).json({ success: false, message: 'Fee categories are temporarily unavailable.' });
  }
});

router.post('/quote', async (req, res) => {
  const { feeIds } = req.body || {};
  if (!Array.isArray(feeIds) || feeIds.length === 0 || feeIds.some((id) => !validFeeIds.includes(id)) || new Set(feeIds).size !== feeIds.length) {
    return res.status(400).json({ success: false, message: 'Select one or more valid fee categories.' });
  }

  try {
    const records = await db.select().from(feeCategories).where(and(inArray(feeCategories.key, feeIds), eq(feeCategories.active, true)));
    const fees = feeIds.map((id) => records.find((fee) => fee.key === id));
    if (fees.some((fee) => !fee)) {
      return res.status(400).json({ success: false, message: 'One or more fee categories are unavailable.' });
    }
    res.json({
      success: true,
      fees: fees.map(({ key, name, amount }) => ({ id: key, name, amount })),
      total: fees.reduce((sum, fee) => sum + fee.amount, 0),
    });
  } catch (error) {
    res.status(503).json({ success: false, message: 'Unable to calculate the fee summary.' });
  }
});

module.exports = router;
