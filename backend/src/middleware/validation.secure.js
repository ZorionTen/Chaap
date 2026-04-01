const validateRegistration = (req, res, next) => {
  const { email, username, full_name, password } = req.body;
  
  const errors = [];
  
  // Email validation
  if (!email) {
    errors.push('Email is required');
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.push('Invalid email format');
  }
  
  // Username validation
  if (!username) {
    errors.push('Username is required');
  } else if (/\s/.test(username)) {
    errors.push('Username cannot contain spaces');
  } else if (!/^[a-zA-Z0-9_]+$/.test(username)) {
    errors.push('Username must be alphanumeric with underscores only');
  } else if (username.length < 3) {
    errors.push('Username must be at least 3 characters long');
  }
  
  // Full name validation
  if (!full_name) {
    errors.push('Full name is required');
  } else if (typeof full_name !== 'string') {
    errors.push('Full name must be a string');
  } else if (full_name.trim().length < 2) {
    errors.push('Full name must be at least 2 characters long');
  }
  
  // Password validation - strengthened
  if (!password) {
    errors.push('Password is required');
  } else if (password.length < 8) {
    errors.push('Password must be at least 8 characters long');
  } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(password)) {
    errors.push('Password must contain at least one uppercase letter, one lowercase letter, and one number');
  }
  
  if (errors.length > 0) {
    return res.status(400).json({
      message: 'Validation failed',
      errors: errors
    });
  }
  
  // Sanitize full_name
  req.body.full_name = full_name.trim().replace(/[<>]/g, '');
  
  next();
};

const validateLogin = (req, res, next) => {
  const { email, password } = req.body;
  
  const errors = [];
  
  // Email validation
  if (!email) {
    errors.push('Email is required');
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.push('Invalid email format');
  }
  
  // Password validation
  if (!password) {
    errors.push('Password is required');
  }
  
  if (errors.length > 0) {
    return res.status(400).json({
      message: 'Validation failed',
      errors: errors
    });
  }
  
  next();
};

module.exports = {
  validateRegistration,
  validateLogin
};
