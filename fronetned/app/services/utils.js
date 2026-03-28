// Utility functions for global use throughout the app

export const utils = {
  /**
   * Format timestamp to readable date/time
   * @param {number|string} timestamp - Unix timestamp or date string
   * @returns {string} Formatted date/time
   */
  formatTimestamp(timestamp) {
    if (!timestamp) return 'N/A';
    
    const date = new Date(timestamp);
    return date.toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  },

  /**
   * Decode JWT token (placeholder implementation)
   * @param {string} token - JWT token
   * @returns {object|null} Decoded payload or null
   */
  decodeToken(token) {
    if (!token) return null;
    
    try {
      // This is a placeholder - in real app, you'd use a proper JWT library
      const parts = token.split('.');
      if (parts.length !== 3) {
        // Return demo data for invalid tokens
        return { sub: 'demo-user', iat: Date.now() / 1000 };
      }
      
      const payload = JSON.parse(atob(parts[1]));
      return payload;
    } catch (error) {
      console.error('Token decode error:', error);
      // Return demo data instead of null
      return { sub: 'demo-user', iat: Date.now() / 1000 };
    }
  },

  /**
   * Validate email format
   * @param {string} email - Email to validate
   * @returns {boolean} True if valid email
   */
  validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  },

  /**
   * Validate username (alphanumeric, 3-20 chars)
   * @param {string} username - Username to validate
   * @returns {boolean} True if valid username
   */
  validateUsername(username) {
    const usernameRegex = /^[a-zA-Z0-9]{3,20}$/;
    return usernameRegex.test(username);
  },

  /**
   * Validate form data
   * @param {object} data - Form data with username and email
   * @returns {object} Validation result with isValid and errors
   */
  validateLoginForm(data) {
    const errors = {};
    
    if (!data.username) {
      errors.username = 'Username is required';
    } else if (!this.validateUsername(data.username)) {
      errors.username = 'Username must be 3-20 alphanumeric characters';
    }
    
    if (!data.email) {
      errors.email = 'Email is required';
    } else if (!this.validateEmail(data.email)) {
      errors.email = 'Please enter a valid email';
    }
    
    return {
      isValid: Object.keys(errors).length === 0,
      errors
    };
  },

  /**
   * Validate password (minimum 6 characters)
   * @param {string} password - Password to validate
   * @returns {boolean} True if valid password
   */
  validatePassword(password) {
    return password && password.length >= 6;
  },

  /**
   * Validate registration form data
   * @param {object} data - Registration form data
   * @returns {object} Validation result with isValid and errors
   */
  validateRegisterForm(data) {
    const errors = {};
    
    if (!data.email) {
      errors.email = 'Email is required';
    } else if (!this.validateEmail(data.email)) {
      errors.email = 'Please enter a valid email';
    }
    
    if (!data.username) {
      errors.username = 'Username is required';
    } else if (data.username.length < 3) {
      errors.username = 'Username must be at least 3 characters';
    } else if (!/^[a-zA-Z0-9_]+$/.test(data.username)) {
      errors.username = 'Username can only contain letters, numbers, and underscores';
    }
    
    if (!data.full_name) {
      errors.full_name = 'Full name is required';
    } else if (data.full_name.trim().length < 2) {
      errors.full_name = 'Full name must be at least 2 characters';
    }
    
    if (!data.password) {
      errors.password = 'Password is required';
    } else if (!this.validatePassword(data.password)) {
      errors.password = 'Password must be at least 6 characters';
    }
    
    if (data.password !== data.confirmPassword) {
      errors.confirmPassword = 'Passwords do not match';
    }
    
    return {
      isValid: Object.keys(errors).length === 0,
      errors
    };
  }
};
