const crypto = require('crypto');
const { sql } = require('drizzle-orm');
const {
  pgTable,
  pgEnum,
  text,
  varchar,
  integer,
  boolean,
  timestamp,
  index,
  check,
} = require('drizzle-orm/pg-core');

// JS property names deliberately match the field names the API has always returned (author, posterURL, isActive, ...)
// so API responses keep their shape; SQL columns are snake_case.
const newId = () => crypto.randomUUID();
const idColumn = () => text('id').primaryKey().$defaultFn(newId);
const createdAt = () => timestamp('created_at', { withTimezone: true, mode: 'date' }).notNull().defaultNow();
const updatedAt = () => timestamp('updated_at', { withTimezone: true, mode: 'date' })
  .notNull()
  .defaultNow()
  .$onUpdate(() => new Date());

const adminRole = pgEnum('admin_role', ['admin', 'superadmin']);
const feeKey = pgEnum('fee_key', ['development', 'tuition']);
const noticeCategory = pgEnum('notice_category', ['General', 'Academics', 'Fees', 'Examinations', 'Events', 'Admissions']);

const admins = pgTable('admins', {
  id: idColumn(),
  username: text('username').notNull().unique(),
  password: text('password').notNull(),
  role: adminRole('role').notNull().default('admin'),
  createdAt: createdAt(),
});

// One row per active admin login. Only the SHA-256 hash of the opaque session token is stored.
const adminSessions = pgTable('admin_sessions', {
  id: idColumn(),
  tokenHash: text('token_hash').notNull().unique(),
  adminId: text('admin_id').notNull().references(() => admins.id, { onDelete: 'cascade' }),
  role: text('role').notNull(),
  userAgent: text('user_agent'),
  expiresAt: timestamp('expires_at', { withTimezone: true, mode: 'date' }).notNull(),
  createdAt: createdAt(),
  updatedAt: updatedAt(),
}, (t) => [
  index('admin_sessions_expires_at_idx').on(t.expiresAt),
]);

const announcements = pgTable('announcements', {
  id: idColumn(),
  text: text('text').notNull(),
  createdAt: createdAt(),
  updatedAt: updatedAt(),
});

const events = pgTable('events', {
  id: idColumn(),
  title: text('title').notNull(),
  details: text('details').notNull(),
  posterURL: text('poster_url').notNull(),
  author: text('author_id').notNull().references(() => admins.id),
  createdAt: createdAt(),
});

const faculty = pgTable('faculty', {
  id: idColumn(),
  name: text('name').notNull(),
  designation: text('designation').notNull(),
  department: text('department').notNull(),
  qualification: text('qualification').notNull(),
  experience: integer('experience').notNull(),
  email: text('email').notNull().unique(),
  phone: text('phone').notNull(),
  image: text('image').notNull().default('default-faculty.jpg'),
  bio: text('bio').notNull(),
  isActive: boolean('is_active').notNull().default(true),
  createdAt: createdAt(),
  updatedAt: updatedAt(),
}, (t) => [
  check('faculty_email_lowercase', sql`${t.email} = lower(${t.email})`),
]);

const feeCategories = pgTable('fee_categories', {
  id: idColumn(),
  key: feeKey('key').notNull().unique(),
  name: text('name').notNull(),
  amount: integer('amount').notNull(),
  active: boolean('active').notNull().default(true),
}, (t) => [
  check('fee_categories_amount_non_negative', sql`${t.amount} >= 0`),
]);

const notices = pgTable('notices', {
  id: idColumn(),
  title: text('title').notNull(),
  details: text('details').notNull(),
  category: noticeCategory('category').notNull().default('General'),
  important: boolean('important').notNull().default(false),
  attachmentUrl: text('attachment_url'),
  attachmentName: text('attachment_name'),
  author: text('author_id').references(() => admins.id, { onDelete: 'set null' }),
  createdAt: createdAt(),
});

const importantLinks = pgTable('important_links', {
  id: idColumn(),
  title: varchar('title', { length: 200 }).notNull(),
  url: text('url').notNull(),
  isExternal: boolean('is_external').notNull().default(false),
  order: integer('order').notNull().default(0),
  active: boolean('active').notNull().default(true),
  createdAt: createdAt(),
  updatedAt: updatedAt(),
});

module.exports = {
  adminRole,
  feeKey,
  noticeCategory,
  admins,
  adminSessions,
  announcements,
  events,
  faculty,
  feeCategories,
  notices,
  importantLinks,
};
