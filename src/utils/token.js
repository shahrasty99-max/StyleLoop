import jwt from 'jsonwebtoken';
import AppError from './AppError.js';

const generateToken = (user) =>
  jwt.sign({ id: user.user_id, role: user.role }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  });

const verifyToken = (token) => {
  try {
    return jwt.verify(token, process.env.JWT_SECRET);
  } catch (err) {
    const msg =
      err.name === 'TokenExpiredError'
        ? 'Your token has expired. Please log in again.'
        : 'Invalid token. Please log in again.';
    throw new AppError(msg, 401);
  }
};

export { generateToken, verifyToken };
