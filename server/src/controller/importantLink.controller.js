const { asc, desc, eq } = require('drizzle-orm');
const { db } = require('../config/db');
const { importantLinks } = require('../db/schema');
const { serializeRow, serializeRows } = require('../utils/serialize');

function normalizeLink(rawUrl) {
  const trimmed = rawUrl.trim();
  if (trimmed.startsWith('/')) return { url: trimmed, isExternal: false };
  if (/^https?:\/\//i.test(trimmed)) return { url: trimmed, isExternal: true };
  return { url: `https://${trimmed}`, isExternal: true };
}

// Keeps the validation messages the API has always returned. With `partial`, only fields that are present are checked.
// `order` may arrive as a number or a numeric string (the admin form sends the raw input value).
function parseLinkInput(body, { partial = false } = {}) {
  const input = body || {};
  const errors = [];
  const values = {};

  if (!partial || input.title !== undefined) {
    if (typeof input.title !== 'string' || !input.title.trim()) errors.push('Link title is required');
    else if (input.title.trim().length > 200) errors.push('Link title cannot exceed 200 characters');
    else values.title = input.title.trim();
  }

  if (!partial || input.url !== undefined) {
    if (typeof input.url !== 'string' || !input.url.trim()) errors.push('Link URL is required');
    else Object.assign(values, normalizeLink(input.url));
  }

  if (input.order !== undefined) {
    const order = typeof input.order === 'string' && input.order.trim() === '' ? NaN : Number(input.order);
    if (!Number.isInteger(order)) errors.push('Order must be a whole number');
    else values.order = order;
  }

  if (input.active !== undefined) {
    if (typeof input.active !== 'boolean') errors.push('Active must be true or false');
    else values.active = input.active;
  }

  return { errors, values };
}

// Get all important links
exports.getAllLinks = async (req, res) => {
  try {
    const links = await db
      .select({
        id: importantLinks.id,
        title: importantLinks.title,
        url: importantLinks.url,
        isExternal: importantLinks.isExternal,
        order: importantLinks.order,
      })
      .from(importantLinks)
      .where(eq(importantLinks.active, true))
      .orderBy(asc(importantLinks.order), desc(importantLinks.createdAt));

    res.status(200).json({
      success: true,
      count: links.length,
      links: serializeRows(links)
    });
  } catch (error) {
    if (process.env.NODE_ENV !== 'production') console.error('Error fetching important links:', error.message);
    res.status(500).json({
      success: false,
      message: 'Server Error: Could not retrieve important links'
    });
  }
};

// Get all links (including inactive) for admin
exports.getAllLinksAdmin = async (req, res) => {
  try {
    const links = await db
      .select()
      .from(importantLinks)
      .orderBy(asc(importantLinks.order), desc(importantLinks.createdAt));

    res.status(200).json({
      success: true,
      count: links.length,
      links: serializeRows(links)
    });
  } catch (error) {
    if (process.env.NODE_ENV !== 'production') console.error('Error fetching important links for admin:', error.message);
    res.status(500).json({
      success: false,
      message: 'Server Error: Could not retrieve important links'
    });
  }
};

// Get a single link by ID
exports.getLinkById = async (req, res) => {
  try {
    const [link] = await db.select().from(importantLinks).where(eq(importantLinks.id, req.params.id)).limit(1);

    if (!link) {
      return res.status(404).json({
        success: false,
        message: 'Important link not found'
      });
    }

    res.status(200).json({
      success: true,
      link: serializeRow(link)
    });
  } catch (error) {
    if (process.env.NODE_ENV !== 'production') console.error('Error fetching important link by ID:', error.message);
    res.status(500).json({
      success: false,
      message: 'Server Error: Could not retrieve the important link'
    });
  }
};

// Create a new link
exports.createLink = async (req, res) => {
  try {
    const { errors, values } = parseLinkInput(req.body);
    if (errors.length > 0) {
      return res.status(400).json({ success: false, message: errors.join(', ') });
    }

    const [link] = await db.insert(importantLinks).values(values).returning();

    res.status(201).json({
      success: true,
      message: 'Important link created successfully',
      link: serializeRow(link)
    });
  } catch (error) {
    if (process.env.NODE_ENV !== 'production') console.error('Error creating important link:', error.message);
    res.status(500).json({
      success: false,
      message: 'Server Error: Could not create important link'
    });
  }
};

// Update a link
exports.updateLink = async (req, res) => {
  try {
    const { errors, values } = parseLinkInput(req.body, { partial: true });
    if (errors.length > 0) {
      return res.status(400).json({ success: false, message: errors.join(', ') });
    }

    const [link] = await db
      .update(importantLinks)
      .set({ ...values, updatedAt: new Date() })
      .where(eq(importantLinks.id, req.params.id))
      .returning();

    if (!link) {
      return res.status(404).json({
        success: false,
        message: 'Important link not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Important link updated successfully',
      link: serializeRow(link)
    });
  } catch (error) {
    if (process.env.NODE_ENV !== 'production') console.error('Error updating important link:', error.message);
    res.status(500).json({
      success: false,
      message: 'Server Error: Could not update important link'
    });
  }
};

// Delete a link
exports.deleteLink = async (req, res) => {
  try {
    const [link] = await db
      .delete(importantLinks)
      .where(eq(importantLinks.id, req.params.id))
      .returning({ id: importantLinks.id });

    if (!link) {
      return res.status(404).json({
        success: false,
        message: 'Important link not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Important link deleted successfully'
    });
  } catch (error) {
    if (process.env.NODE_ENV !== 'production') console.error('Error deleting important link:', error.message);
    res.status(500).json({
      success: false,
      message: 'Server Error: Could not delete important link'
    });
  }
};
