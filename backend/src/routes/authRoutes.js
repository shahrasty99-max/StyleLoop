import express from "express";

import {
  register,
  login,
  getMe,
  updateMe,
} from "../controllers/authController.js";

import { protect } from "../middleware/authMiddleware.js";

import uploadProfile from "../middleware/uploadProfile.js";

import {
  uploadProfilePicture,
} from "../controllers/profileController.js";

const router = express.Router();

// REGISTER
router.post("/register", register);

// LOGIN
router.post("/login", login);

// GET PROFILE
router.get("/me", protect, getMe);

// UPDATE PROFILE
router.put("/me", protect, updateMe);

// UPLOAD PROFILE PICTURE
router.post(
  "/me/profile-picture",
  protect,
  uploadProfile.single("profile_picture"),
  uploadProfilePicture
);

export default router;