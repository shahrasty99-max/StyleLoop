import { AppError } from "../utils/AppError.js";
import { validateCloth } from "../utils/validator.js";
import * as Cloth from "../models/clothesModel.js";

function parseId(value) {
  const id = Number(value);
  if (!Number.isInteger(id) || id < 1) {
    throw new AppError("Invalid clothing item id", 400);
  }
  return id;
}

export async function getCategories(req, res) {
  const categories = await Cloth.findCategories();
  res.json(categories);
}

export async function getAllClothes(req, res) {
  const { category, gender, size, status, search } = req.query;
  const clothes = await Cloth.findAll({ category, gender, size, status, search });
  res.json(clothes);
}

export async function getClothById(req, res) {
  const cloth = await Cloth.findById(parseId(req.params.id));
  if (!cloth) {
    throw new AppError("Clothing item not found", 404);
  }
  res.json(cloth);
}

export async function createCloth(req, res) {
  const error = validateCloth(req.body);
  if (error) {
    throw new AppError(error, 400);
  }
  const cloth = await Cloth.create({
    title: req.body.title.trim(),
    description: req.body.description || null,
    category_id: req.body.category_id || null,
    gender: String(req.body.gender).toLowerCase(),
    size: req.body.size ? String(req.body.size).toUpperCase() : "M",
    item_condition: req.body.item_condition || "Excellent",
    rent_price: Number(req.body.rent_price),
    buy_price: Number(req.body.buy_price),
    stock: req.body.stock !== undefined ? Number(req.body.stock) : 1,
    image_url: req.body.image_url || null,
    status: req.body.status ? String(req.body.status).toLowerCase() : "available",
  });
  res.status(201).json(cloth);
}

export async function updateCloth(req, res) {
  const id = parseId(req.params.id);
  const error = validateCloth(req.body);
  if (error) {
    throw new AppError(error, 400);
  }
  const cloth = await Cloth.update(id, {
    title: req.body.title.trim(),
    description: req.body.description || null,
    category_id: req.body.category_id || null,
    gender: String(req.body.gender).toLowerCase(),
    size: req.body.size ? String(req.body.size).toUpperCase() : "M",
    item_condition: req.body.item_condition || "Excellent",
    rent_price: Number(req.body.rent_price),
    buy_price: Number(req.body.buy_price),
    stock: req.body.stock !== undefined ? Number(req.body.stock) : 1,
    image_url: req.body.image_url || null,
    status: req.body.status ? String(req.body.status).toLowerCase() : "available",
  });
  if (!cloth) {
    throw new AppError("Clothing item not found", 404);
  }
  res.json(cloth);
}

export async function deleteCloth(req, res) {
  const cloth = await Cloth.remove(parseId(req.params.id));
  if (!cloth) {
    throw new AppError("Clothing item not found", 404);
  }
  res.json({ message: "Clothing item deleted", cloth });
}