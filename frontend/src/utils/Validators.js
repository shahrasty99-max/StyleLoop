const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export function validateLogin({ email, password }) {
  const errors = {};
  if (!email.trim()) {
    errors.email = "Email is required";
  } else if (!EMAIL_REGEX.test(email.trim())) {
    errors.email = "Enter a valid email address";
  }
  if (!password) {
    errors.password = "Password is required";
  }
  return errors;
}
export function validateRegister({
  name,
  email,
  password,
  confirmPassword,
  agreeTerms,
}) {
  const errors = {};
  if (name.trim().length < 2) {
    errors.name = "Name must be at least 2 characters";
  }
  if (!email.trim()) {
    errors.email = "Email is required";
  } else if (!EMAIL_REGEX.test(email.trim())) {
    errors.email = "Enter a valid email address";
  }
  if (password.length < 8) {
    errors.password = "Password must be at least 8 characters";
  } else if (password.length > 72) {
    errors.password = "Password must be at most 72 characters";
  }
  if (confirmPassword !== password) {
    errors.confirmPassword = "Passwords do not match";
  }
  if (!agreeTerms) {
    errors.agreeTerms = "You must accept the Terms and Conditions";
  }
  return errors;
}
export function validateCloth({
  title,
  gender,
  rent_price,
  buy_price,
  stock,
  status,
}) {
  const errors = {};
  if (!title.trim()) {
    errors.title = "Title is required";
  }
  if (!["men", "women"].includes(gender.trim().toLowerCase())) {
    errors.gender = "Gender must be men or women";
  }
  if (
    String(rent_price).trim() === "" ||
    Number.isNaN(Number(rent_price)) ||
    Number(rent_price) < 0
  ) {
    errors.rent_price = "Rent price must be a number 0 or more";
  }
  if (
    String(buy_price).trim() === "" ||
    Number.isNaN(Number(buy_price)) ||
    Number(buy_price) < 0
  ) {
    errors.buy_price = "Buy price must be a number 0 or more";
  }
  if (
    String(stock).trim() === "" ||
    !Number.isInteger(Number(stock)) ||
    Number(stock) < 0
  ) {
    errors.stock = "Stock must be a whole number 0 or more";
  }
  if (!["available", "unavailable"].includes(status.trim().toLowerCase())) {
    errors.status = "Status must be available or unavailable";
  }
  return errors;
}