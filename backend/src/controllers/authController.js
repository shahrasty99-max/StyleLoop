import bcrypt from 'bcryptjs';
import * as User from '../models/userModel.js';
import AppError from '../utils/AppError.js';
import { generateToken, verifyToken } from '../utils/token.js';
import { validateRegister, validateLogin, validateProfile } from '../utils/validator.js';

const register = async (req, res) => {
  const body = req.body || {};
  validateRegister(body);

  if (await User.findByEmail(body.email)) throw new AppError('Email is already registered', 409);

  const hashed = await bcrypt.hash(body.password, 10);
  const user = await User.createUser({
    name: body.name,
    email: body.email,
    password: hashed,
    phone: body.phone || null,
    address: body.address || null,
  });

  res.status(201).json({
    success: true,
    message: 'Account created successfully',
    token: generateToken(user),
    user,
  });
};

const login = async (req, res) => {
  const body = req.body || {};
  validateLogin(body);

  const found = await User.findByEmail(body.email);
  if (!found || !(await bcrypt.compare(body.password, found.password))) {
    throw new AppError('Invalid email or password', 401);
  }
  if (!found.is_active) throw new AppError('This account has been deactivated', 403);

  const { password, ...user } = found;
  res.json({ success: true, message: 'Login successful', token: generateToken(user), user });
};

const getMe = async (req, res) => {
  res.json({ success: true, user: req.user });
};

const updateMe = async (req, res) => {
  const body = req.body || {};
  validateProfile(body);
  const user = await User.updateProfile(req.user.user_id, body);
  res.json({ success: true, message: 'Profile updated', user });
};

const protect = async (req, res, next) => {
  const header = req.headers.authorization || '';
  if (!header.startsWith('Bearer ')) throw new AppError('Please log in to access this route', 401);

  const decoded = verifyToken(header.split(' ')[1]);
  const user = await User.findById(decoded.id);
  if (!user) throw new AppError('The user for this token no longer exists', 401);
  if (!user.is_active) throw new AppError('This account has been deactivated', 403);

  req.user = user;
  next();
};

const restrictTo = (...roles) => (req, res, next) => {
  if (!roles.includes(req.user.role)) throw new AppError('You do not have permission to do this', 403);
  next();
};

export { register, login, getMe, updateMe, protect, restrictTo };
