import AppError from "../utils/AppError.js";
import { updateProfilePicture } from "../models/userModel.js";

export async function uploadProfilePicture(req, res) {
  if (!req.file) {
    throw new AppError("Please select a profile picture", 400);
  }

  const imagePath = `/uploads/profiles/${req.file.filename}`;

  const user = await updateProfilePicture(req.userId, imagePath);

  if (!user) {
    throw new AppError("User not found", 404);
  }

  res.json({
    success: true,
    message: "Profile picture uploaded successfully",
    user,
  });
}