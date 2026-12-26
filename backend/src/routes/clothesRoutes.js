import express from "express";

import {
  getCategories,
  getAllClothes,
  getClothById,
  createCloth,
  updateCloth,
  deleteCloth,
} from "../controllers/clothesController.js";

import {
  protect,
  requireProfilePicture,
} from "../middleware/authMiddleware.js";

const router = express.Router();

// PUBLIC ROUTES
router.get("/categories", getCategories);
router.get("/", getAllClothes);
router.get("/:id", getClothById);

// PROTECTED ROUTES
router.post(
  "/",
  protect,
  requireProfilePicture,
  createCloth
);

router.put(
  "/:id",
  protect,
  requireProfilePicture,
  updateCloth
);

router.delete(
  "/:id",
  protect,
  requireProfilePicture,
  deleteCloth
);

export default router;