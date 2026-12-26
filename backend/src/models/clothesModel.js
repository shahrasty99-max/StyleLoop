import { query } from "../config/db.js";

// SELECT CLOTHES
const SELECT_CLOTH = `
  SELECT
    d.dress_id,
    d.user_id,
    d.title,
    d.description,
    d.gender,
    d.size,
    d.item_condition,
    d.rent_price,
    d.buy_price,
    d.stock,
    d.image_url,
    d.status,
    d.created_at,
    d.category_id,
    c.name AS category
  FROM dresses d
  LEFT JOIN categories c ON c.category_id = d.category_id
`;

// GET ALL CATEGORIES
export async function findCategories() {
  const { rows } = await query(
    "SELECT category_id, name, description FROM categories ORDER BY name"
  );

  return rows;
}

// GET ALL CLOTHES
export async function findAll({
  category,
  gender,
  size,
  status,
  search,
}) {
  const { rows } = await query(
    `${SELECT_CLOTH}
     WHERE ($1::text IS NULL OR c.name ILIKE $1 OR d.category_id::text = $1)
       AND ($2::text IS NULL OR d.gender = $2)
       AND ($3::text IS NULL OR UPPER(d.size) = UPPER($3))
       AND ($4::text IS NULL OR d.status = $4)
       AND ($5::text IS NULL OR d.title ILIKE $5 OR d.description ILIKE $5)
     ORDER BY d.created_at DESC`,
    [
      category || null,
      gender ? gender.toLowerCase() : null,
      size || null,
      status ? status.toLowerCase() : null,
      search ? `%${search.trim()}%` : null,
    ]
  );

  return rows;
}

// GET CLOTH BY ID
export async function findById(id) {
  const { rows } = await query(
    `${SELECT_CLOTH} WHERE d.dress_id = $1`,
    [id]
  );

  return rows[0];
}

// CREATE CLOTH
export async function create(cloth) {
  const { rows } = await query(
    `INSERT INTO dresses
      (
        title,
        description,
        category_id,
        gender,
        size,
        item_condition,
        rent_price,
        buy_price,
        stock,
        image_url,
        status,
        user_id
      )
     VALUES (
       $1, $2, $3, $4, $5, $6,
       $7, $8, $9, $10, $11, $12
     )
     RETURNING dress_id`,
    [
      cloth.title,
      cloth.description,
      cloth.category_id,
      cloth.gender,
      cloth.size,
      cloth.item_condition,
      cloth.rent_price,
      cloth.buy_price,
      cloth.stock,
      cloth.image_url,
      cloth.status,
      cloth.user_id,
    ]
  );

  return findById(rows[0].dress_id);
}

// UPDATE CLOTH
export async function update(id, cloth) {
  const { rows } = await query(
    `UPDATE dresses
     SET
       title = $1,
       description = $2,
       category_id = $3,
       gender = $4,
       size = $5,
       item_condition = $6,
       rent_price = $7,
       buy_price = $8,
       stock = $9,
       image_url = $10,
       status = $11
     WHERE dress_id = $12
     RETURNING dress_id`,
    [
      cloth.title,
      cloth.description,
      cloth.category_id,
      cloth.gender,
      cloth.size,
      cloth.item_condition,
      cloth.rent_price,
      cloth.buy_price,
      cloth.stock,
      cloth.image_url,
      cloth.status,
      id,
    ]
  );

  if (!rows[0]) {
    return undefined;
  }

  return findById(id);
}

// DELETE CLOTH
export async function remove(id) {
  const { rows } = await query(
    `DELETE FROM dresses
     WHERE dress_id = $1
     RETURNING dress_id, title`,
    [id]
  );

  return rows[0];
}