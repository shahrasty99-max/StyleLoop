import express from "express";

import {
  getAllUsers,
  updateUser,
  deactivateUser,
} from "../controllers/adminUserController.js";

import {
  protect,
  authorize,
} from "../middleware/authMiddleware.js";

const router = express.Router();

// Only admins can access these routes
router.use(protect);
router.use(authorize("admin"));

// GET ALL USERS
router.get("/users", getAllUsers);

// UPDATE USER
router.put("/users/:id", updateUser);

// DEACTIVATE USER
router.patch("/users/:id/deactivate", deactivateUser);

export default router;