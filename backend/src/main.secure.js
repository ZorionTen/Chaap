const config = require('./config');
const express = require('express');
const { MongoClient, ObjectId } = require('mongodb');
const bcrypt = require('bcrypt');

// Import routes
const { createAuthRoutes } = require('./routes/authRoutes.secure');

const app = express();
const port = config.server.port;

// Middleware
app.use(express.json());

// MongoDB connection
let db;
let client;

const connectDB = async () => {
  try {
    const { username, password, url, appName, databaseName, replicaSet, authSource } = config.mongodb;
    
    const mongoUri = `mongodb://${username}:${password}@${url}/?ssl=true&replicaSet=${replicaSet}&authSource=${authSource}&appName=${appName}`;
    
    client = new MongoClient(mongoUri);
    await client.connect();
    db = client.db(databaseName);
    
    console.log('✅ MongoDB connected successfully!');
    return true;
  } catch (error) {
    console.error('❌ MongoDB connection failed:', error.message);
    console.log('⚠️  Continuing without database (user operations will be limited)');
    return false;
  }
};

// Export database connection for other modules
const getDB = () => db;
const getClient = () => client;

// Use auth routes
app.use('/auth', createAuthRoutes(getDB));

// Health check
app.get('/', (req, res) => {
  res.json({ 
    message: 'Secure Backend API is running!',
    endpoints: {
      register: 'POST /auth/register',
      login: 'POST /auth/login',
      users: 'GET /auth/users'
    }
  });
});

// Start server
const startServer = async () => {
  await connectDB();
  app.listen(port, () => {
    console.log(`🚀 Secure server is running on http://localhost:${port}`);
    console.log('📝 Available endpoints:');
    console.log('   POST /auth/register - Register new user');
    console.log('   POST /auth/login - Login user');
    console.log('   GET /auth/users - Get all users');
    console.log('   GET / - Health check');
  });
};

startServer().catch(console.error);
