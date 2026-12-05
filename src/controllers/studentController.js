import { query } from '../config/db.js';
import AppError from '../utils/AppError.js';
import { validateCloth, isBlank, isNumber } from '../utils/validator.js';

const SELECT_CLOTH = `
  SELECT d.dress_id, d.title, d.description, d.gender, d.size, d.item_condition,
         d.rent_price, d.buy_price, d.stock, d.image_url, d.status, d.created_at,
         d.category_id, c.name AS category
    FROM dresses d
    LEFT JOIN categories c ON c.category_id = d.category_id`;

const SORTS = {
  newest: 'd.created_at DESC',
  oldest: 'd.created_at ASC',
  price_asc: 'd.rent_price ASC',
  price_desc: 'd.rent_price DESC',
  name: 'd.title ASC',
};

const parseId = (value) => {
  if (!/^\d+$/.test(String(value))) throw new AppError('ID must be a positive number', 400);
  return Number(value);
};

const resolveCategoryId = async (body) => {
  if (!isBlank(body.category_id)) {
    if (!/^\d+$/.test(String(body.category_id))) throw new AppError('category_id must be a number', 400);
    const r = await query('SELECT category_id FROM categories WHERE category_id = $1', [body.category_id]);
    if (!r.rowCount) throw new AppError('Category not found', 404);
    return r.rows[0].category_id;
  }
  if (!isBlank(body.category)) {
    const r = await query('SELECT category_id FROM categories WHERE name ILIKE $1', [String(body.category).trim()]);
    if (!r.rowCount) throw new AppError(`Category "${body.category}" not found`, 404);
    return r.rows[0].category_id;
  }
  return undefined;
};

const getCategories = async (req, res) => {
  const { rows } = await query('SELECT category_id, name, description FROM categories ORDER BY name');
  res.json({ success: true, count: rows.length, data: rows });
};

const getAllClothes = async (req, res) => {
  const { search, gender, category, size, status, min_price, max_price, sort } = req.query;
  const params = [];
  const where = [];
  const push = (v) => {
    params.push(v);
    return `$${params.length}`;
  };

  if (search) {
    const p = push(`%${String(search).trim()}%`);
    where.push(`(d.title ILIKE ${p} OR d.description ILIKE ${p})`);
  }
  if (gender) where.push(`d.gender = ${push(String(gender).toLowerCase())}`);
  if (category) {
    if (/^\d+$/.test(String(category))) where.push(`d.category_id = ${push(Number(category))}`);
    else where.push(`c.name ILIKE ${push(String(category))}`);
  }
  if (size) where.push(`UPPER(d.size) = ${push(String(size).toUpperCase())}`);
  if (status) where.push(`d.status = ${push(String(status).toLowerCase())}`);
  if (min_price !== undefined) {
    if (!isNumber(min_price)) throw new AppError('min_price must be a number', 400);
    where.push(`d.rent_price >= ${push(Number(min_price))}`);
  }
  if (max_price !== undefined) {
    if (!isNumber(max_price)) throw new AppError('max_price must be a number', 400);
    where.push(`d.rent_price <= ${push(Number(max_price))}`);
  }

  const whereSql = where.length ? `WHERE ${where.join(' AND ')}` : '';
  const orderSql = SORTS[sort] || SORTS.newest;
  const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
  const limit = Math.min(Math.max(parseInt(req.query.limit, 10) || 12, 1), 100);

  const countRes = await query(
    `SELECT COUNT(*)::int AS total FROM dresses d LEFT JOIN categories c ON c.category_id = d.category_id ${whereSql}`,
    params
  );
  const total = countRes.rows[0].total;

  const dataRes = await query(
    `${SELECT_CLOTH} ${whereSql} ORDER BY ${orderSql} LIMIT ${push(limit)} OFFSET ${push((page - 1) * limit)}`,
    params
  );

  res.json({
    success: true,
    count: dataRes.rows.length,
    total,
    page,
    pages: Math.ceil(total / limit) || 1,
    data: dataRes.rows,
  });
};

const getClothById = async (req, res) => {
  const id = parseId(req.params.id);
  const { rows } = await query(`${SELECT_CLOTH} WHERE d.dress_id = $1`, [id]);
  if (!rows.length) throw new AppError('Clothing item not found', 404);
  res.json({ success: true, data: rows[0] });
};

const createCloth = async (req, res) => {
  const body = req.body || {};
  validateCloth(body);
  const categoryId = (await resolveCategoryId(body)) ?? null;

  const { rows } = await query(
    `INSERT INTO dresses
       (title, description, category_id, gender, size, item_condition, rent_price, buy_price, stock, image_url, status)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11)
     RETURNING dress_id`,
    [
      body.title.trim(),
      body.description || null,
      categoryId,
      String(body.gender).toLowerCase(),
      body.size ? String(body.size).toUpperCase() : 'M',
      body.item_condition || 'Excellent',
      Number(body.rent_price),
      Number(body.buy_price),
      body.stock !== undefined ? Number(body.stock) : 1,
      body.image_url || null,
      body.status ? String(body.status).toLowerCase() : 'available',
    ]
  );

  const created = await query(`${SELECT_CLOTH} WHERE d.dress_id = $1`, [rows[0].dress_id]);
  res.status(201).json({ success: true, message: 'Clothing item added', data: created.rows[0] });
};

const updateCloth = async (req, res) => {
  const id = parseId(req.params.id);
  const body = req.body || {};
  validateCloth(body, true);

  const sets = [];
  const params = [];
  const add = (column, value) => {
    params.push(value);
    sets.push(`${column} = $${params.length}`);
  };

  if (body.title !== undefined) add('title', body.title.trim());
  if (body.description !== undefined) add('description', body.description);
  if (body.gender !== undefined) add('gender', String(body.gender).toLowerCase());
  if (body.size !== undefined) add('size', String(body.size).toUpperCase());
  if (body.item_condition !== undefined) add('item_condition', body.item_condition);
  if (body.rent_price !== undefined) add('rent_price', Number(body.rent_price));
  if (body.buy_price !== undefined) add('buy_price', Number(body.buy_price));
  if (body.stock !== undefined) add('stock', Number(body.stock));
  if (body.image_url !== undefined) add('image_url', body.image_url);
  if (body.status !== undefined) add('status', String(body.status).toLowerCase());

  const categoryId = await resolveCategoryId(body);
  if (categoryId !== undefined) add('category_id', categoryId);

  if (!sets.length) throw new AppError('Send at least one field to update', 400);

  params.push(id);
  const result = await query(`UPDATE dresses SET ${sets.join(', ')} WHERE dress_id = $${params.length} RETURNING dress_id`, params);
  if (!result.rowCount) throw new AppError('Clothing item not found', 404);

  const updated = await query(`${SELECT_CLOTH} WHERE d.dress_id = $1`, [id]);
  res.json({ success: true, message: 'Clothing item updated', data: updated.rows[0] });
};

const deleteCloth = async (req, res) => {
  const id = parseId(req.params.id);
  const { rowCount } = await query('DELETE FROM dresses WHERE dress_id = $1', [id]);
  if (!rowCount) throw new AppError('Clothing item not found', 404);
  res.json({ success: true, message: 'Clothing item deleted' });
};

export { getCategories, getAllClothes, getClothById, createCloth, updateCloth, deleteCloth };
