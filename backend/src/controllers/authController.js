import bcrypt from 'bcryptjs';
import * as User from '../models/userModel.js';
import AppError from '../utils/AppError.js';
import { generateToken } from '../utils/token.js';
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

export { register, login, getMe, updateMe };