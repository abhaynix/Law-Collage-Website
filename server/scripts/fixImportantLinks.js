require('dotenv').config();
const { eq } = require('drizzle-orm');
const { db, connectDB, disconnectDB } = require('../src/config/db');
const { importantLinks } = require('../src/db/schema');

async function run() {
  if (!(await connectDB())) {
    console.error('FATAL: DATABASE_URL is not defined');
    return 1;
  }

  const links = await db.select().from(importantLinks);
  let fixed = 0;

  for (const link of links) {
    const trimmed = link.url.trim();
    let newUrl = trimmed;
    let newIsExternal = link.isExternal;

    if (!trimmed.startsWith('/') && !/^https?:\/\//i.test(trimmed)) {
      newUrl = `https://${trimmed}`;
      newIsExternal = true;
    } else if (/^https?:\/\//i.test(trimmed) && !link.isExternal) {
      newIsExternal = true;
    }

    if (newUrl !== link.url || newIsExternal !== link.isExternal) {
      await db.update(importantLinks)
        .set({ url: newUrl, isExternal: newIsExternal })
        .where(eq(importantLinks.id, link.id));
      fixed++;
      console.log(`Fixed: ${trimmed} -> ${newUrl} (isExternal: ${newIsExternal})`);
    }
  }

  console.log(`Done. Fixed ${fixed} of ${links.length} links.`);
  return 0;
}

run()
  .catch((err) => {
    console.error(err);
    return 1;
  })
  .then(async (code) => {
    await disconnectDB();
    process.exit(code);
  });
