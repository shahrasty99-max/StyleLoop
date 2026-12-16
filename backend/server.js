import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import express from 'express';
import cors from 'cors';
import { pool } from './src/config/db.js';
import { initDb } from './src/config/initDb.js';
import logger from './src/middleware/logger.js';
import notFound from './src/middleware/notFound.js';
import errorHandler from './src/middleware/errorHandler.js';
import authRoutes from './src/routes/authRoutes.js';
import clothesRoutes from './src/routes/clothesRoutes.js';
import { seedAdmin } from "./src/config/seedAdmin.js";
const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.join(__dirname, '.env') });

const app = express();
const PORT = process.env.PORT || 8000;

app.use(cors());
app.use(express.json());
app.use(logger);

app.get('/', (req, res) => {
  res.json({ success: true, message: 'StyleLoop API is running', sprint: 1 });
});
app.use(cors({ origin: process.env.CLIENT_URL,credentials: true }));

app.get('/api/health', async (req, res) => {
  const { rows } = await pool.query('SELECT NOW() AS server_time');
  res.json({ success: true, database: 'connected', server_time: rows[0].server_time });
});

app.use('/api/auth', authRoutes);
app.use('/api/clothes', clothesRoutes);

app.use(notFound);
app.use(errorHandler);

const start = async () => {
  try {
    await initDb();
    await seedAdmin();
    app.listen(PORT, () => console.log(`StyleLoop server running on http://localhost:${PORT}`));
  } catch (err) {
    if (err.code === '28P01') console.error('[db] Wrong password - check DB_PASSWORD in .env');
    else if (err.code === 'ECONNREFUSED') console.error('[db] PostgreSQL is not running on', process.env.DB_HOST, process.env.DB_PORT);
    else console.error('[server] Failed to start:', err.message);
    process.exit(1);
  }
};

start();
