import { query } from '../config/db.js';

const PUBLIC_FIELDS = 'user_id, name, email, phone, address, role, is_active, created_at';

const createUser = async ({ name, email, password, phone = null, address = null, role = 'customer' }) => {
  const { rows } = await query(
    `INSERT INTO users (name, email, password, phone, address, role)
     VALUES ($1, $2, $3, $4, $5, $6)
     RETURNING ${PUBLIC_FIELDS}`,
    [name.trim(), email.trim().toLowerCase(), password, phone, address, role]
  );
  return rows[0];
};

const findByEmail = async (email) => {
  const { rows } = await query('SELECT * FROM users WHERE email = $1', [email.trim().toLowerCase()]);
  return rows[0];
};

const findById = async (id) => {
  const { rows } = await query(`SELECT ${PUBLIC_FIELDS} FROM users WHERE user_id = $1`, [id]);
  return rows[0];
};

const updateProfile = async (id, { name, phone, address }) => {
  const { rows } = await query(
    `UPDATE users
        SET name    = COALESCE($1, name),
            phone   = COALESCE($2, phone),
            address = COALESCE($3, address)
      WHERE user_id = $4
      RETURNING ${PUBLIC_FIELDS}`,
    [name ? name.trim() : null, phone ?? null, address ?? null, id]
  );
  return rows[0];
};

const getAllUsers = async () => {
  const { rows } = await query(`SELECT ${PUBLIC_FIELDS} FROM users ORDER BY user_id`);
  return rows;
};

export { createUser, findByEmail, findById, updateProfile, getAllUsers };

export async function upsertAdmin(name, email, passwordHash) {
  const { rows } = await query(
    `INSERT INTO users (name, email, password, role)
     VALUES ($1, $2, $3, 'admin')
     ON CONFLICT (email)
     DO UPDATE SET name = $1, password = $3, role = 'admin'
     RETURNING user_id, name, email, role`,
    [name, email, passwordHash],
  );
  return rows[0];
}
