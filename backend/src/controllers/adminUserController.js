import * as User from "../models/userModel.js";
import AppError from "../utils/AppError.js";

// GET ALL USERS
export async function getAllUsers(req, res) {
  const users = await User.getAllUsers();

  res.json({
    success: true,
    users,
  });
}

// ADMIN UPDATE USER
export async function updateUser(req, res) {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id < 1) {
    throw new AppError("Invalid user ID", 400);
  }

  const { name, phone, address } = req.body;

  const user = await User.adminUpdateUser(id, {
    name,
    phone,
    address,
  });

  if (!user) {
    throw new AppError("User not found", 404);
  }

  res.json({
    success: true,
    message: "User updated successfully",
    user,
  });
}

// ADMIN DEACTIVATE USER
export async function deactivateUser(req, res) {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id < 1) {
    throw new AppError("Invalid user ID", 400);
  }

  // Prevent admin from deactivating their own account
  if (id === Number(req.userId)) {
    throw new AppError("You cannot deactivate your own account", 403);
  }

  const user = await User.deactivateUser(id);

  if (!user) {
    throw new AppError("User not found", 404);
  }

  res.json({
    success: true,
    message: "User deactivated successfully",
    user,
  });
}