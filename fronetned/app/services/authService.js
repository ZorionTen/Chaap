// Auth service for API integration
import config from '../config';

const API_BASE_URL = config.api.baseURL;

/**
 * Login user with email and password
 * @param {string} email - User email
 * @param {string} password - User password
 * @returns {Promise<{success: boolean, data?: object, error?: string}>}
 */
export const loginUser = async (email, password) => {
  try {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: config.api.headers,
      body: JSON.stringify({ email, password }),
    });

    const data = await response.json();

    if (!response.ok) {
      return {
        success: false,
        error: data.message || 'Login failed',
        errors: data.errors,
      };
    }

    return {
      success: true,
      data: data.user,
    };
  } catch (error) {
    return {
      success: false,
      error: 'Network error. Please check your connection.',
    };
  }
};

/**
 * Register new user
 * @param {object} userData - User registration data
 * @param {string} userData.email - User email
 * @param {string} userData.username - User username
 * @param {string} userData.full_name - User full name
 * @param {string} userData.password - User password
 * @returns {Promise<{success: boolean, data?: object, error?: string}>}
 */
export const registerUser = async (userData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/auth/register`, {
      method: 'POST',
      headers: config.api.headers,
      body: JSON.stringify(userData),
    });

    const data = await response.json();

    if (!response.ok) {
      return {
        success: false,
        error: data.message || 'Registration failed',
        errors: data.errors,
      };
    }

    return {
      success: true,
      data: data.user,
    };
  } catch (error) {
    return {
      success: false,
      error: 'Network error. Please check your connection.',
    };
  }
};

/**
 * Get all users
 * @returns {Promise<{success: boolean, data?: object[], error?: string}>}
 */
export const getUsers = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/auth/users`, {
      headers: config.api.headers,
    });

    const data = await response.json();

    if (!response.ok) {
      return {
        success: false,
        error: data.message || 'Failed to get users',
      };
    }

    return {
      success: true,
      data: data.users,
    };
  } catch (error) {
    return {
      success: false,
      error: 'Network error. Please check your connection.',
    };
  }
};
