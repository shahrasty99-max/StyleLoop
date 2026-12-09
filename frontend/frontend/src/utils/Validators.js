const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateLogin({ email, password }) {
  const errors = {};
  if (!EMAIL.test(email.trim())) errors.email = "Enter a valid email address";
  if (!password) errors.password = "Password is required";
  return errors;
}
export function validateRegister({ name, email, password, confirmPassword }) {
  const errors = validateLogin({ email, password });
  if (name.trim().length < 2) errors.name = "Name must be at least 2 characters";
  if (password.length < 8 || password.length > 72) errors.password = "Password must be 8 to 72 characters";
  if (confirmPassword !== password) errors.confirmPassword = "Passwords do not match";
  return errors;
}
