import bcrypt from 'bcryptjs';
import { pathToFileURL } from 'url';
import pg from 'pg';
import { pool, query, dbConfig } from './db.js';
import { categories, clothes } from '../data/studentData.js';

const { Client } = pg;

const createDatabaseIfMissing = async () => {
  if (!/^[A-Za-z0-9_]+$/.test(dbConfig.database)) {
    throw new Error('DB_NAME may only contain letters, numbers and underscores');
  }
  const client = new Client({ ...dbConfig, database: 'postgres' });
  await client.connect();
  try {
    const { rowCount } = await client.query('SELECT 1 FROM pg_database WHERE datname = $1', [
      dbConfig.database,
    ]);
    if (!rowCount) {
      await client.query(`CREATE DATABASE "${dbConfig.database}"`);
      console.log(`[db] Database "${dbConfig.database}" created`);
    }
  } finally {
    await client.end();
  }
};

const createTables = async () => {
  await query(`
    CREATE TABLE IF NOT EXISTS users (
      user_id     SERIAL PRIMARY KEY,
      name        VARCHAR(100)  NOT NULL,
      email       VARCHAR(150)  NOT NULL UNIQUE,
      password    VARCHAR(255)  NOT NULL,
      phone       VARCHAR(20),
      address     TEXT,
      role        VARCHAR(20)   NOT NULL DEFAULT 'customer' CHECK (role IN ('customer', 'admin')),
      is_active   BOOLEAN       NOT NULL DEFAULT TRUE,
      created_at  TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
  `);

  await query(`
    CREATE TABLE IF NOT EXISTS categories (
      category_id  SERIAL PRIMARY KEY,
      name         VARCHAR(80) NOT NULL UNIQUE,
      description  TEXT
    );
  `);

  await query(`
    CREATE TABLE IF NOT EXISTS dresses (
      dress_id        SERIAL PRIMARY KEY,
      title           VARCHAR(150)  NOT NULL,
      description     TEXT,
      category_id     INTEGER REFERENCES categories(category_id) ON DELETE SET NULL,
      gender          VARCHAR(10)   NOT NULL CHECK (gender IN ('men', 'women')),
      size            VARCHAR(10)   NOT NULL DEFAULT 'M',
      item_condition  VARCHAR(30)   NOT NULL DEFAULT 'Excellent',
      rent_price      NUMERIC(10,2) NOT NULL CHECK (rent_price >= 0),
      buy_price       NUMERIC(10,2) NOT NULL CHECK (buy_price >= 0),
      stock           INTEGER       NOT NULL DEFAULT 1 CHECK (stock >= 0),
      image_url       TEXT,
      status          VARCHAR(20)   NOT NULL DEFAULT 'available' CHECK (status IN ('available', 'unavailable')),
      created_at      TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
  `);

  await query('CREATE INDEX IF NOT EXISTS idx_dresses_gender   ON dresses(gender);');
  await query('CREATE INDEX IF NOT EXISTS idx_dresses_category ON dresses(category_id);');
};

const seedCategories = async () => {
  for (const c of categories) {
    await query(
      'INSERT INTO categories (name, description) VALUES ($1, $2) ON CONFLICT (name) DO NOTHING',
      [c.name, c.description]
    );
  }
};

const seedClothes = async () => {
  const { rows } = await query('SELECT COUNT(*)::int AS total FROM dresses');
  if (rows[0].total > 0) return;

  const cats = await query('SELECT category_id, name FROM categories');
  const idByName = Object.fromEntries(cats.rows.map((r) => [r.name, r.category_id]));

  for (const c of clothes) {
    await query(
      `INSERT INTO dresses
        (title, description, category_id, gender, size, item_condition, rent_price, buy_price, stock, image_url)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)`,
      [
        c.title, c.description, idByName[c.category] || null, c.gender, c.size,
        c.item_condition, c.rent_price, c.buy_price, c.stock, c.image_url,
      ]
    );
  }
  console.log(`[db] Seeded ${clothes.length} sample clothes`);
};

const seedAdmin = async () => {
  const name = process.env.ADMIN_NAME || 'StyleLoop Admin';
  const email = (process.env.ADMIN_EMAIL || 'admin@styleloop.com').toLowerCase();
  const password = process.env.ADMIN_PASSWORD || 'Admin@123';

  const exists = await query('SELECT 1 FROM users WHERE email = $1', [email]);
  if (exists.rowCount) return;

  const hashed = await bcrypt.hash(password, 10);
  await query(
    `INSERT INTO users (name, email, password, role) VALUES ($1, $2, $3, 'admin')`,
    [name, email, hashed]
  );
  console.log(`[db] Default admin created -> ${email}`);
};

const initDb = async () => {
  await createDatabaseIfMissing();
  await createTables();
  await seedCategories();
  await seedClothes();
  await seedAdmin();
  console.log(`[db] PostgreSQL ready (database: ${dbConfig.database})`);
};

export { initDb, seedAdmin };

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  initDb()
    .then(() => pool.end())
    .catch((err) => {
      console.error('[db] Init failed:', err.message);
      pool.end();
      process.exit(1);
    });
}
