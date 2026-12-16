import { verifyToken } from "../utils/token.js";
import AppError from "../utils/AppError.js";
import { findById } from "../models/userModel.js";

export async function protect(req, res, next) {
  const header = req.headers.authorization || "";
  if (!header.startsWith("Bearer ")) {
    throw new AppError("Not logged in", 401);
  }
  const token = header.split(" ")[1];
  let decoded;
  try {
    decoded = verifyToken(token);
  } catch {
    throw new AppError("Invalid or expired token", 401);
  }
  const user = await findById(decoded.id);
  if (!user) {
    throw new AppError("User no longer exists", 401);
  }
  if (!user.is_active) {
    throw new AppError("This account has been deactivated", 403);
  }
  req.user = user;
  req.userId = user.user_id;
  next();
}

export function authorize(...roles) {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      throw new AppError("You do not have permission to do this", 403);
    }
    next();
  };
}