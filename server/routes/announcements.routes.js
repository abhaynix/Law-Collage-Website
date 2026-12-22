const express = require('express');
const router = express.Router();
const { desc, eq } = require('drizzle-orm');
const { db } = require('../src/config/db');
const { announcements } = require('../src/db/schema');
const { verifyToken } = require('../src/middleware/auth');
const { serializeRow, serializeRows } = require('../src/utils/serialize');

const isValidText = (value) => typeof value === 'string' && value.trim().length > 0;

// Get all announcements (public)
router.get('/', async (req, res) => {
  try {
    const rows = await db.select().from(announcements).orderBy(desc(announcements.createdAt));
    res.json({ success: true, announcements: serializeRows(rows) });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// Create a new announcement (admin only)
router.post('/', verifyToken, async (req, res) => {
  try {
    const { text } = req.body || {};
    if (!isValidText(text)) return res.status(400).json({ success: false, message: 'Announcement text is required' });
    const [announcement] = await db.insert(announcements).values({ text }).returning();
    res.json({ success: true, announcement: serializeRow(announcement) });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// Update an announcement (admin only)
router.put('/:id', verifyToken, async (req, res) => {
  try {
    const { text } = req.body || {};
    if (!isValidText(text)) return res.status(400).json({ success: false, message: 'Announcement text is required' });
    const [updated] = await db.update(announcements).set({ text }).where(eq(announcements.id, req.params.id)).returning();
    if (!updated) return res.status(404).json({ success: false, message: 'Announcement not found' });
    res.json({ success: true, announcement: serializeRow(updated) });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// Delete an announcement (admin only)
router.delete('/:id', verifyToken, async (req, res) => {
  try {
    const [deleted] = await db.delete(announcements).where(eq(announcements.id, req.params.id)).returning({ id: announcements.id });
    if (!deleted) return res.status(404).json({ success: false, message: 'Announcement not found' });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

module.exports = router;
