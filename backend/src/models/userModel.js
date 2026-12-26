import { query } from '../config/db.js';

// Public user fields (never include password)
const PUBLIC_FIELDS = `
  user_id,
  name,
  email,
  phone,
  address,
  role,
  is_active,
  created_at,
  profile_picture
`;

// CREATE USER
const createUser = async ({
  name,
  email,
  password,
  phone = null,
  address = null,
  role = 'customer'
}) => {
  const { rows } = await query(
    `INSERT INTO users (name, email, password, phone, address, role)
     VALUES ($1, $2, $3, $4, $5, $6)
     RETURNING ${PUBLIC_FIELDS}`,
    [
      name.trim(),
      email.trim().toLowerCase(),
      password,
      phone,
      address,
      role
    ]
  );

  return rows[0];
};

// FIND USER BY EMAIL
const findByEmail = async (email) => {
  const { rows } = await query(
    'SELECT * FROM users WHERE email = $1',
    [email.trim().toLowerCase()]
  );

  return rows[0];
};

// FIND USER BY ID
const findById = async (id) => {
  const { rows } = await query(
    `SELECT ${PUBLIC_FIELDS}
     FROM users
     WHERE user_id = $1`,
    [id]
  );

  return rows[0];
};

// UPDATE USER PROFILE
const updateProfile = async (id, { name, phone, address }) => {
  const { rows } = await query(
    `UPDATE users
     SET
       name = COALESCE($1, name),
       phone = COALESCE($2, phone),
       address = COALESCE($3, address)
     WHERE user_id = $4
     RETURNING ${PUBLIC_FIELDS}`,
    [
      name ? name.trim() : null,
      phone ?? null,
      address ?? null,
      id
    ]
  );

  return rows[0];
};

// UPDATE PROFILE PICTURE
const updateProfilePicture = async (id, profilePicture) => {
  const { rows } = await query(
    `UPDATE users
     SET profile_picture = $1
     WHERE user_id = $2
     RETURNING ${PUBLIC_FIELDS}`,
    [profilePicture, id]
  );

  return rows[0];
};

// GET ALL USERS
const getAllUsers = async () => {
  const { rows } = await query(
    `SELECT ${PUBLIC_FIELDS}
     FROM users
     ORDER BY user_id`
  );

  return rows;
};

// CREATE OR UPDATE ADMIN
export async function upsertAdmin(name, email, passwordHash) {
  const { rows } = await query(
    `INSERT INTO users (name, email, password, role)
     VALUES ($1, $2, $3, 'admin')
     ON CONFLICT (email)
     DO UPDATE SET
       name = $1,
       password = $3,
       role = 'admin'
     RETURNING user_id, name, email, role`,
    [name, email, passwordHash]
  );

  return rows[0];
}

// EXPORT FUNCTIONS
export {
  createUser,
  findByEmail,
  findById,
  updateProfile,
  updateProfilePicture,
  getAllUsers
};
// ADMIN UPDATE USER
export async function adminUpdateUser(id, { name, phone, address }) {
  const { rows } = await query(
    `UPDATE users
     SET name = COALESCE($1, name),
         phone = COALESCE($2, phone),
         address = COALESCE($3, address)
     WHERE user_id = $4
     RETURNING ${PUBLIC_FIELDS}`,
    [
      name?.trim() || null,
      phone ?? null,
      address ?? null,
      id,
    ]
  );

  return rows[0];
}

// ADMIN DEACTIVATE USER
export async function deactivateUser(id) {
  const { rows } = await query(
    `UPDATE users
     SET is_active = false
     WHERE user_id = $1
     RETURNING ${PUBLIC_FIELDS}`,
    [id]
  );

  return rows[0];
}