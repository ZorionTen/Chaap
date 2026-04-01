const express = require('express');
const router = express.Router();
const { register, login, getAllUsers } = require('../controllers/authController.secure');
const { validateRegistration, validateLogin } = require('../middleware/validation');

// Factory function to create routes with database connection
const createAuthRoutes = (getDB) => {
  // Registration route
  router.post('/register', validateRegistration, (req, res) => register(req, res, getDB()));
  
  // Login route
  router.post('/login', validateLogin, (req, res) => login(req, res, getDB()));
  
  // Get all users route
  router.get('/users', (req, res) => getAllUsers(req, res, getDB()));
  
  return router;
};

module.exports = { createAuthRoutes };
