require('dotenv').config();
const { eq } = require('drizzle-orm');
const { db, connectDB, disconnectDB } = require('../src/config/db');
const { admins } = require('../src/db/schema');
const { hashPassword } = require('../src/utils/password');
const { isUniqueViolation } = require('../src/utils/dbErrors');

const createAdmin = async () => {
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

  const [existing] = await db.select({ id: admins.id }).from(admins).where(eq(admins.username, username)).limit(1);
  if (existing) {
    console.log('Admin account already exists for that username');
    return 0;
  }

  try {
    const [admin] = await db.insert(admins).values({ username, password: await hashPassword(password) }).returning({ username: admins.username });
    console.log('Admin account created:', admin.username);
    console.log('Password was not logged — it was supplied via ADMIN_PASSWORD.');
    return 0;
  } catch (error) {
    if (isUniqueViolation(error)) {
      console.log('Admin account already exists for that username');
      return 0;
    }
    throw error;
  }
};

createAdmin()
  .catch((error) => {
    console.error('Error creating admin:', error);
    return 1;
  })
  .then(async (code) => {
    await disconnectDB();
    process.exit(code);
  });
