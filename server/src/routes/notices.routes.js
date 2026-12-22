const express = require('express');
const { desc, eq } = require('drizzle-orm');
const { db } = require('../config/db');
const { notices } = require('../db/schema');
const { verifyToken, isAdmin } = require('../middleware/auth');
const { serializeRow, serializeRows } = require('../utils/serialize');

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
    const rows = await db.select().from(notices).orderBy(desc(notices.createdAt));
    res.json({ success: true, notices: serializeRows(rows) });
  } catch (error) {
    res.status(503).json({ success: false, message: 'Notices are temporarily unavailable.' });
  }
});

router.post('/', verifyToken, isAdmin, async (req, res) => {
  try {
    const validationError = validateNotice(req.body);
    if (validationError) return res.status(400).json({ success: false, message: validationError });
    const { title, details, category, important, attachmentUrl, attachmentName } = req.body;
    const [notice] = await db.insert(notices).values({
      title: title.trim(), details: details.trim(), category, important,
      attachmentUrl: attachmentUrl?.trim(), attachmentName: attachmentName?.trim(), author: req.user.id,
    }).returning();
    res.status(201).json({ success: true, notice: serializeRow(notice) });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Unable to create notice.' });
  }
});

router.put('/:id', verifyToken, isAdmin, async (req, res) => {
  try {
    const validationError = validateNotice(req.body);
    if (validationError) return res.status(400).json({ success: false, message: validationError });
    const { title, details, category, important, attachmentUrl, attachmentName } = req.body;
    // Drizzle skips undefined values, so omitted optional fields are left unchanged.
    const [notice] = await db.update(notices).set({
      title: title.trim(), details: details.trim(), category, important,
      attachmentUrl: attachmentUrl?.trim(), attachmentName: attachmentName?.trim(),
    }).where(eq(notices.id, req.params.id)).returning();
    if (!notice) return res.status(404).json({ success: false, message: 'Notice not found.' });
    res.json({ success: true, notice: serializeRow(notice) });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Unable to update notice.' });
  }
});

router.delete('/:id', verifyToken, isAdmin, async (req, res) => {
  try {
    const [notice] = await db.delete(notices).where(eq(notices.id, req.params.id)).returning({ id: notices.id });
    if (!notice) return res.status(404).json({ success: false, message: 'Notice not found.' });
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Unable to delete notice.' });
  }
});

module.exports = router;
