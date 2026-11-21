const express = require('express');
const { Notice } = require('../model/notice.model');
const { verifyToken, isAdmin } = require('../middleware/auth');

const router = express.Router();
const categories = ['General', 'Academics', 'Fees', 'Examinations', 'Events', 'Admissions'];

const isValidAttachmentUrl = (value) => {
  if (typeof value !== 'string' || !value.trim()) return true;
  if (value.startsWith('/') && !value.startsWith('//')) return true;
  try {
    return ['http:', 'https:'].includes(new URL(value).protocol);
  } catch {
    return false;
  }
};

const validateNotice = (body) => {
  if (!body || typeof body !== 'object' || Array.isArray(body)) return 'Notice data is required.';
  if (typeof body.title !== 'string' || !body.title.trim() || body.title.length > 200) return 'A title of up to 200 characters is required.';
  if (typeof body.details !== 'string' || !body.details.trim() || body.details.length > 10000) return 'Notice details of up to 10,000 characters are required.';
  if (body.category !== undefined && !categories.includes(body.category)) return 'Choose a valid notice category.';
  if (body.important !== undefined && typeof body.important !== 'boolean') return 'Important must be true or false.';
  if (!isValidAttachmentUrl(body.attachmentUrl)) return 'Attachment URL must use http or https.';
  if (body.attachmentName !== undefined && (typeof body.attachmentName !== 'string' || body.attachmentName.length > 100)) return 'Attachment label must be up to 100 characters.';
  return '';
};

router.get('/', async (req, res) => {
  try {
    const notices = await Notice.find({}).sort({ createdAt: -1 }).lean();
    res.json({ success: true, notices });
  } catch (error) {
    res.status(503).json({ success: false, message: 'Notices are temporarily unavailable.' });
  }
});

router.post('/', verifyToken, isAdmin, async (req, res) => {
  try {
    const validationError = validateNotice(req.body);
    if (validationError) return res.status(400).json({ success: false, message: validationError });
    const { title, details, category, important, attachmentUrl, attachmentName } = req.body;
    const notice = await Notice.create({ title: title.trim(), details: details.trim(), category, important, attachmentUrl: attachmentUrl?.trim(), attachmentName: attachmentName?.trim(), author: req.user.id });
    res.status(201).json({ success: true, notice });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Unable to create notice.' });
  }
});

router.put('/:id', verifyToken, isAdmin, async (req, res) => {
  try {
    const validationError = validateNotice(req.body);
    if (validationError) return res.status(400).json({ success: false, message: validationError });
    const { title, details, category, important, attachmentUrl, attachmentName } = req.body;
    const notice = await Notice.findByIdAndUpdate(req.params.id, {
      title: title.trim(), details: details.trim(), category, important,
      attachmentUrl: attachmentUrl?.trim(), attachmentName: attachmentName?.trim(),
    }, { new: true, runValidators: true });
    if (!notice) return res.status(404).json({ success: false, message: 'Notice not found.' });
    res.json({ success: true, notice });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Unable to update notice.' });
  }
});

router.delete('/:id', verifyToken, isAdmin, async (req, res) => {
  try {
    const notice = await Notice.findByIdAndDelete(req.params.id);
    if (!notice) return res.status(404).json({ success: false, message: 'Notice not found.' });
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Unable to delete notice.' });
  }
});

module.exports = router;
