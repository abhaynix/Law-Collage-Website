const mongoose = require('mongoose');

const feeCategorySchema = new mongoose.Schema({
  key: { type: String, enum: ['development', 'tuition'], unique: true, required: true },
  name: { type: String, required: true },
  amount: { type: Number, required: true, min: 0, validate: Number.isInteger },
  active: { type: Boolean, default: true },
});

const FeeCategory = mongoose.model('FeeCategory', feeCategorySchema);

module.exports = {
  FeeCategory,
  DEFAULT_FEE_CATEGORIES: [
    { key: 'development', name: 'Development Fees', amount: 2774, active: true },
    { key: 'tuition', name: 'Tuition Fees', amount: 27726, active: true },
  ],
};
