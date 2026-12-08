import { pool } from '../config/db.js';
import { getAllUsers } from '../models/user.js';

(async () => {
  try {
    const users = await getAllUsers();
    if (!users.length) console.log('No users found.');
    else console.table(users);
  } catch (err) {
    console.error('Could not read users:', err.message);
  } finally {
    await pool.end();
  }
})();
