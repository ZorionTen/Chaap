const User = require('../models/User.secure');

const register = async (req, res, db) => {
  try {
    const { email, username, full_name, password } = req.body;
    
    // Create User instance with database connection
    const userModel = new User(db);
    
    // Check if user already exists by email
    const existingUserByEmail = await userModel.findByEmail(email);
    if (existingUserByEmail) {
      return res.status(400).json({ message: 'User with this email already exists' });
    }
    
    // Check if username already exists
    const existingUserByUsername = await userModel.findByUsername(username);
    if (existingUserByUsername) {
      return res.status(400).json({ message: 'Username already taken' });
    }
    
    // Create new user
    const user = await userModel.create({
      email,
      username,
      full_name,
      password
    });
    
    console.log(`✅ New user registered: ${email}`);
    
    res.status(201).json({
      message: 'User registered successfully',
      user: User.sanitizeUser(user)
    });
  } catch (error) {
    console.error('Registration error:', error);
    
    // Handle duplicate key errors
    if (error.code === 11000) {
      const field = Object.keys(error.keyPattern)[0];
      return res.status(400).json({ 
        message: `${field === 'email' ? 'Email' : 'Username'} already exists` 
      });
    }
    
    // Don't expose internal error details
    res.status(500).json({ 
      message: 'Registration failed'
    });
  }
};

const login = async (req, res, db) => {
  try {
    const { email, password } = req.body;
    
    // Create User instance with database connection
    const userModel = new User(db);
    
    // Find user by email
    const user = await userModel.findByEmail(email);
    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }
    
    // Check if user is active
    if (!user.is_active) {
      return res.status(401).json({ message: 'Account is deactivated' });
    }
    
    // Verify password
    const isPasswordValid = await User.verifyPassword(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }
    
    // Update last login
    await userModel.updateLastLogin(user._id);
    
    console.log(`✅ User logged in: ${email}`);
    
    res.json({
      message: 'Login successful',
      user: User.sanitizeUser(user)
    });
  } catch (error) {
    console.error('Login error:', error);
    // Don't expose internal error details
    res.status(500).json({ 
      message: 'Login failed'
    });
  }
};

const getAllUsers = async (req, res, db) => {
  try {
    // Create User instance with database connection
    const userModel = new User(db);
    
    const users = await userModel.findAllActive();
    
    res.json({
      message: 'Users retrieved successfully',
      users: users
    });
  } catch (error) {
    console.error('Get users error:', error);
    res.status(500).json({ 
      message: 'Failed to get users'
    });
  }
};

module.exports = {
  register,
  login,
  getAllUsers
};
