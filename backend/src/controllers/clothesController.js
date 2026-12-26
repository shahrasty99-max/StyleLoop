import AppError from "../utils/AppError.js";
import { validateCloth } from "../utils/validator.js";
import * as Cloth from "../models/clothesModel.js";

// Validate clothing item ID
function parseId(value) {
  const id = Number(value);

  if (!Number.isInteger(id) || id < 1) {
    throw new AppError("Invalid clothing item id", 400);
  }

  return id;
}

// GET ALL CATEGORIES
export async function getCategories(req, res) {
  const categories = await Cloth.findCategories();
  res.json(categories);
}

// GET ALL CLOTHES
export async function getAllClothes(req, res) {
  const { category, gender, size, status, search } = req.query;

  const clothes = await Cloth.findAll({
    category,
    gender,
    size,
    status,
    search,
  });

  res.json(clothes);
}

// GET CLOTH BY ID
export async function getClothById(req, res) {
  const id = parseId(req.params.id);

  const cloth = await Cloth.findById(id);

  if (!cloth) {
    throw new AppError("Clothing item not found", 404);
  }

  res.json(cloth);
}

// CREATE CLOTH
export async function createCloth(req, res) {
  const error = validateCloth(req.body);

  if (error) {
    throw new AppError(error, 400);
  }

  // Check logged-in user
  if (!req.userId) {
    throw new AppError("You must be logged in to add clothes", 401);
  }

  const cloth = await Cloth.create({
    user_id: req.userId,
    title: req.body.title.trim(),
    description: req.body.description || null,
    category_id: req.body.category_id || null,
    gender: String(req.body.gender).toLowerCase(),
    size: req.body.size
      ? String(req.body.size).toUpperCase()
      : "M",
    item_condition: req.body.item_condition || "Excellent",
    rent_price: Number(req.body.rent_price),
    buy_price: Number(req.body.buy_price),
    stock:
      req.body.stock !== undefined
        ? Number(req.body.stock)
        : 1,
    image_url: req.body.image_url || null,
    status: req.body.status
      ? String(req.body.status).toLowerCase()
      : "available",
  });

  res.status(201).json(cloth);
}

// UPDATE CLOTH
export async function updateCloth(req, res) {
  const id = parseId(req.params.id);

  // Find existing clothing item
  const existingCloth = await Cloth.findById(id);

  if (!existingCloth) {
    throw new AppError("Clothing item not found", 404);
  }

  // Only owner or admin can update
  if (
    req.user.role !== "admin" &&
    Number(existingCloth.user_id) !== Number(req.userId)
  ) {
    throw new AppError("You cannot edit this clothing item", 403);
  }

  // Validate updated data
  const error = validateCloth(req.body);

  if (error) {
    throw new AppError(error, 400);
  }

  const cloth = await Cloth.update(id, {
    title: req.body.title.trim(),
    description: req.body.description || null,
    category_id: req.body.category_id || null,
    gender: String(req.body.gender).toLowerCase(),
    size: req.body.size
      ? String(req.body.size).toUpperCase()
      : "M",
    item_condition: req.body.item_condition || "Excellent",
    rent_price: Number(req.body.rent_price),
    buy_price: Number(req.body.buy_price),
    stock:
      req.body.stock !== undefined
        ? Number(req.body.stock)
        : 1,
    image_url: req.body.image_url || null,
    status: req.body.status
      ? String(req.body.status).toLowerCase()
      : "available",
  });

  if (!cloth) {
    throw new AppError("Clothing item not found", 404);
  }

  res.json(cloth);
}

// DELETE CLOTH
export async function deleteCloth(req, res) {
  const id = parseId(req.params.id);

  // Find existing clothing item
  const existingCloth = await Cloth.findById(id);

  if (!existingCloth) {
    throw new AppError("Clothing item not found", 404);
  }

  // Only owner or admin can delete
  if (
    req.user.role !== "admin" &&
    Number(existingCloth.user_id) !== Number(req.userId)
  ) {
    throw new AppError("You cannot delete this clothing item", 403);
  }

  const cloth = await Cloth.remove(id);

  if (!cloth) {
    throw new AppError("Clothing item not found", 404);
  }

  res.json({
    message: "Clothing item deleted successfully",
    cloth,
  });
}