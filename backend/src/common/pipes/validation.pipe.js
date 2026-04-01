const { PipeTransform, Injectable, BadRequestException } = require('@nestjs/common');

@Injectable()
class ValidationPipe {
  constructor(validationFunction) {
    this.validationFunction = validationFunction;
  }

  transform(value) {
    const errors = this.validationFunction(value);
    
    if (errors.length > 0) {
      throw new BadRequestException({
        message: 'Validation failed',
        errors: errors
      });
    }
    
    return value;
  }
}

// Validation functions
const validateRegistration = (data) => {
  const { email, username, full_name, password } = data;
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
  
  // Password validation
  if (!password) {
    errors.push('Password is required');
  } else if (password.length < 8) {
    errors.push('Password must be at least 8 characters long');
  } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(password)) {
    errors.push('Password must contain at least one uppercase letter, one lowercase letter, and one number');
  }
  
  // Sanitize full_name
  if (full_name) {
    data.full_name = full_name.trim().replace(/[<>]/g, '');
  }
  
  return errors;
};

const validateLogin = (data) => {
  const { email, password } = data;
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
  
  return errors;
};

// Factory functions for creating validation pipes
const createValidationPipe = (validationFunction) => {
  return new ValidationPipe(validationFunction);
};

module.exports = {
  ValidationPipe,
  validateRegistration,
  validateLogin,
  createValidationPipe,
};
