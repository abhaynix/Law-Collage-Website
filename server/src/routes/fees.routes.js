const express = require('express');
const { FeeCategory } = require('../model/feeCategory.model');

const router = express.Router();
const validFeeIds = ['development', 'tuition'];

router.get('/', async (req, res) => {
  try {
    const fees = await FeeCategory.find({ active: true }).sort({ _id: 1 }).lean();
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
    const records = await FeeCategory.find({ key: { $in: feeIds }, active: true }).lean();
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
