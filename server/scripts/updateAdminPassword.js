require('dotenv').config();
const { eq } = require('drizzle-orm');
const { db, connectDB, disconnectDB } = require('../src/config/db');
const { admins, adminSessions } = require('../src/db/schema');
const { hashPassword } = require('../src/utils/password');

const updatePassword = async () => {
  const username = process.env.ADMIN_USERNAME;
  const password = process.env.ADMIN_PASSWORD;
  if (!username || !password) {
    console.error('FATAL: ADMIN_USERNAME and ADMIN_PASSWORD must be set in the environment');
    return 1;
  }

  if (!(await connectDB())) {
    console.error('FATAL: DATABASE_URL is not defined');
    return 1;
  }

  const [admin] = await db
    .update(admins)
    .set({ password: await hashPassword(password) })
    .where(eq(admins.username, username))
    .returning({ id: admins.id, username: admins.username });

  if (!admin) {
    console.log('Admin account not found for', username);
    console.log('Run createAdmin.js instead');
    return 1;
  }

  // A password change signs the admin out everywhere.
  await db.delete(adminSessions).where(eq(adminSessions.adminId, admin.id));
  console.log('Admin password updated for:', admin.username);
  console.log('Existing sessions for this admin were revoked.');
  return 0;
};

updatePassword()
  .catch((error) => {
    console.error('Error updating password:', error);
    return 1;
  })
  .then(async (code) => {
    await disconnectDB();
    process.exit(code);
  });
