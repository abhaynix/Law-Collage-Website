const { asc, eq } = require('drizzle-orm');
const { db } = require('../config/db');
const { faculty } = require('../db/schema');
const { catchAsync } = require('../utils/catchAsync');
const { isUniqueViolation } = require('../utils/dbErrors');
const { serializeRow, serializeRows } = require('../utils/serialize');

const REQUIRED_TEXT_FIELDS = [
    ['name', 'Name is required'],
    ['designation', 'Designation is required'],
    ['department', 'Department is required'],
    ['qualification', 'Qualification is required'],
    ['email', 'Email is required'],
    ['phone', 'Phone number is required'],
    ['bio', 'Bio is required'],
];
const TRIMMED_FIELDS = new Set(['name', 'designation', 'department', 'email']);

// Only these fields can be written (no mass assignment from req.body). With `partial`, only fields
// that are present are validated, which is what updates need.
const parseFacultyInput = (body, { partial = false } = {}) => {
    const input = body && typeof body === 'object' && !Array.isArray(body) ? body : {};
    const errors = [];
    const values = {};

    for (const [field, message] of REQUIRED_TEXT_FIELDS) {
        if (partial && input[field] === undefined) continue;
        if (typeof input[field] !== 'string' || !input[field].trim()) {
            errors.push(message);
        } else {
            const value = TRIMMED_FIELDS.has(field) ? input[field].trim() : input[field];
            values[field] = field === 'email' ? value.toLowerCase() : value;
        }
    }

    if (!partial || input.experience !== undefined) {
        const experience = typeof input.experience === 'string' && input.experience.trim() === '' ? NaN : Number(input.experience);
        if (input.experience === undefined || input.experience === null) errors.push('Experience is required');
        else if (!Number.isInteger(experience) || experience < 0) errors.push('Experience must be a whole number of years');
        else values.experience = experience;
    }

    if (input.image !== undefined) {
        if (typeof input.image !== 'string' || !input.image.trim()) errors.push('Image must be a non-empty string');
        else values.image = input.image;
    }

    if (input.isActive !== undefined) {
        if (typeof input.isActive !== 'boolean') errors.push('isActive must be true or false');
        else values.isActive = input.isActive;
    }

    return { errors, values };
};

const duplicateEmail = (res) => res.status(409).json({
    success: false,
    message: 'A faculty member with this email already exists'
});

// Create new faculty member
exports.createFaculty = catchAsync(async (req, res) => {
    const { errors, values } = parseFacultyInput(req.body);
    if (errors.length > 0) {
        return res.status(400).json({ success: false, message: errors.join(', ') });
    }

    try {
        const [created] = await db.insert(faculty).values(values).returning();
        res.status(201).json({
            success: true,
            data: serializeRow(created)
        });
    } catch (error) {
        if (isUniqueViolation(error)) return duplicateEmail(res);
        throw error;
    }
});

// Get all faculty members
exports.getAllFaculty = catchAsync(async (req, res) => {
    const rows = await db.select().from(faculty)
        .where(eq(faculty.isActive, true))
        .orderBy(asc(faculty.name));

    res.status(200).json({
        success: true,
        count: rows.length,
        data: serializeRows(rows)
    });
});

// Get single faculty member
exports.getFaculty = catchAsync(async (req, res) => {
    const [member] = await db.select().from(faculty).where(eq(faculty.id, req.params.id)).limit(1);

    if (!member) {
        return res.status(404).json({
            success: false,
            message: 'Faculty member not found'
        });
    }

    res.status(200).json({
        success: true,
        data: serializeRow(member)
    });
});

// Update faculty member
exports.updateFaculty = catchAsync(async (req, res) => {
    const { errors, values } = parseFacultyInput(req.body, { partial: true });
    if (errors.length > 0) {
        return res.status(400).json({ success: false, message: errors.join(', ') });
    }
    if (Object.keys(values).length === 0) {
        return res.status(400).json({ success: false, message: 'No valid fields to update' });
    }

    try {
        const [member] = await db.update(faculty).set(values).where(eq(faculty.id, req.params.id)).returning();

        if (!member) {
            return res.status(404).json({
                success: false,
                message: 'Faculty member not found'
            });
        }

        res.status(200).json({
            success: true,
            data: serializeRow(member)
        });
    } catch (error) {
        if (isUniqueViolation(error)) return duplicateEmail(res);
        throw error;
    }
});

// Delete faculty member (soft delete)
exports.deleteFaculty = catchAsync(async (req, res) => {
    const [member] = await db.update(faculty)
        .set({ isActive: false })
        .where(eq(faculty.id, req.params.id))
        .returning({ id: faculty.id });

    if (!member) {
        return res.status(404).json({
            success: false,
            message: 'Faculty member not found'
        });
    }

    res.status(200).json({
        success: true,
        message: 'Faculty member deleted successfully'
    });
});
