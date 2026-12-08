import AppError from './AppError.js';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const GENDERS = ['men', 'women'];
const STATUSES = ['available', 'unavailable'];

const isBlank = (v) => v === undefined || v === null || String(v).trim() === '';
const isNumber = (v) => !isBlank(v) && !Number.isNaN(Number(v));

const throwIfErrors = (errors) => {
  if (errors.length) throw new AppError('Validation failed', 400, errors);
};

const validateRegister = (body = {}) => {
  const errors = [];
  if (isBlank(body.name)) errors.push('Full name is required');
  else if (String(body.name).trim().length < 2) errors.push('Full name must be at least 2 characters');

  if (isBlank(body.email)) errors.push('Email is required');
  else if (!EMAIL_REGEX.test(String(body.email).trim())) errors.push('Email address is not valid');

  if (isBlank(body.password)) errors.push('Password is required');
  else if (String(body.password).length < 8) errors.push('Password must be at least 8 characters');

  if (body.confirmPassword !== undefined && body.confirmPassword !== body.password) {
    errors.push('Passwords do not match');
  }
  if (!isBlank(body.phone) && !/^[0-9+\-\s()]{7,20}$/.test(String(body.phone))) {
    errors.push('Phone number is not valid');
  }
  throwIfErrors(errors);
};

const validateLogin = (body = {}) => {
  const errors = [];
  if (isBlank(body.email)) errors.push('Email is required');
  else if (!EMAIL_REGEX.test(String(body.email).trim())) errors.push('Email address is not valid');
  if (isBlank(body.password)) errors.push('Password is required');
  throwIfErrors(errors);
};

const validateProfile = (body = {}) => {
  const errors = [];
  if (body.name !== undefined && String(body.name).trim().length < 2) {
    errors.push('Full name must be at least 2 characters');
  }
  if (!isBlank(body.phone) && !/^[0-9+\-\s()]{7,20}$/.test(String(body.phone))) {
    errors.push('Phone number is not valid');
  }
  throwIfErrors(errors);
};

const validateCloth = (body = {}, partial = false) => {
  const errors = [];
  const has = (k) => body[k] !== undefined;

  if (!partial || has('title')) {
    if (isBlank(body.title)) errors.push('Title is required');
  }
  if (!partial || has('gender')) {
    if (!GENDERS.includes(String(body.gender).toLowerCase())) errors.push("Gender must be 'men' or 'women'");
  }
  if (!partial || has('rent_price')) {
    if (!isNumber(body.rent_price) || Number(body.rent_price) < 0) errors.push('rent_price must be a number >= 0');
  }
  if (!partial || has('buy_price')) {
    if (!isNumber(body.buy_price) || Number(body.buy_price) < 0) errors.push('buy_price must be a number >= 0');
  }
  if (has('stock') && (!Number.isInteger(Number(body.stock)) || Number(body.stock) < 0)) {
    errors.push('stock must be a whole number >= 0');
  }
  if (has('status') && !STATUSES.includes(String(body.status).toLowerCase())) {
    errors.push("status must be 'available' or 'unavailable'");
  }
  throwIfErrors(errors);
};

export { validateRegister, validateLogin, validateProfile, validateCloth, isBlank, isNumber };
