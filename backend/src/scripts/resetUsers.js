import { pool, query } from '../config/db.js';
import { seedAdmin } from '../config/initDb.js';

(async () => {
  try {
    await query('TRUNCATE TABLE users RESTART IDENTITY CASCADE');
    console.log('All users deleted.');
    await seedAdmin();
  } catch (err) {
    console.error('Reset failed:', err.message);
  } finally {
    await pool.end();
  }
})();
