export const EMAIL_REGEX = /^\S+@\S+\.\S+$/;

export const validateName = (name) => {
  const trimmed = name.trim();
  if (!trimmed) {
    return 'Full name is required';
  }
  if (trimmed.length > 50) {
    return 'Full name cannot be longer than 50 characters';
  }
  return '';
};

export const validateEmail = (email) => {
  const trimmed = email.trim();
  if (!trimmed) {
    return 'Email is required';
  }
  if (!EMAIL_REGEX.test(trimmed)) {
    return 'Please enter a valid email address';
  }
  return '';
};

export const validatePassword = (password, { enforceStrength = false } = {}) => {
  if (!password) {
    return 'Password is required';
  }
  if (enforceStrength) {
    if (password.length < 6) {
      return 'Password must be at least 6 characters';
    }
    if (password.length > 72) {
      return 'Password cannot be longer than 72 characters';
    }
  }
  return '';
};

export const validateConfirmPassword = (password, confirmPassword) => {
  if (!confirmPassword) {
    return 'Please confirm your password';
  }
  if (password !== confirmPassword) {
    return 'Passwords do not match';
  }
  return '';
};
