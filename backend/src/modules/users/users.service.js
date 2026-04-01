const { Injectable } = require('@nestjs/common');
const { MongoClient, ObjectId } = require('mongodb');
const bcrypt = require('bcrypt');

@Injectable()
class UsersService {
  constructor() {
    this.client = null;
    this.db = null;
    this.collection = null;
  }

  async onModuleInit() {
    await this.connectToDatabase();
  }

  async connectToDatabase() {
    try {
      const config = require('../../config');
      const { username, password, url, appName, databaseName, replicaSet, authSource } = config.mongodb;
      
      const mongoUri = `mongodb://${username}:${password}@${url}/?ssl=true&replicaSet=${replicaSet}&authSource=${authSource}&appName=${appName}`;
      
      this.client = new MongoClient(mongoUri);
      await this.client.connect();
      this.db = this.client.db(databaseName);
      this.collection = this.db.collection('users');
      
      console.log('✅ MongoDB connected successfully!');
    } catch (error) {
      console.error('❌ MongoDB connection failed:', error.message);
      throw error;
    }
  }

  // Helper function for secure password hashing
  static async hashPassword(password) {
    const saltRounds = 12;
    return await bcrypt.hash(password, saltRounds);
  }

  // Helper function to verify password
  static async verifyPassword(password, storedHash) {
    try {
      return await bcrypt.compare(password, storedHash);
    } catch (error) {
      console.error('Password verification failed:', error.message);
      return false;
    }
  }

  // Create a new user
  async create(userData) {
    const { email, username, full_name, password } = userData;
    
    // Hash password
    const hashedPassword = await UsersService.hashPassword(password);
    
    const newUser = {
      email: email.toLowerCase(),
      username,
      full_name: full_name.trim().replace(/[<>]/g, ''),
      password: hashedPassword,
      is_active: true,
      last_login: null,
      created_at: new Date(),
      updated_at: new Date()
    };

    const result = await this.collection.insertOne(newUser);
    return { ...newUser, _id: result.insertedId };
  }

  // Find user by email
  async findByEmail(email) {
    const user = await this.collection.findOne({ email: email.toLowerCase() });
    if (user) {
      // Convert ObjectId to string for consistency
      user._id = user._id.toString();
    }
    return user;
  }

  // Find user by username
  async findByUsername(username) {
    const user = await this.collection.findOne({ username });
    if (user) {
      // Convert ObjectId to string for consistency
      user._id = user._id.toString();
    }
    return user;
  }

  // Find user by ID
  async findById(id) {
    const user = await this.collection.findOne({ _id: new ObjectId(id) });
    if (user) {
      // Convert ObjectId to string for consistency
      user._id = user._id.toString();
    }
    return user;
  }

  // Update user last login
  async updateLastLogin(userId) {
    await this.collection.updateOne(
      { _id: new ObjectId(userId) },
      { 
        $set: { 
          last_login: new Date(),
          updated_at: new Date()
        }
      }
    );
  }

  // Get all active users
  async findAllActive() {
    const users = await this.collection.find(
      { is_active: true },
      { 
        projection: { password: 0 } // Exclude password field
      }
    ).toArray();
    
    // Convert ObjectIds to strings
    return users.map(user => ({
      ...user,
      _id: user._id.toString()
    }));
  }

  // Sanitize user object (remove password)
  static sanitizeUser(user) {
    const { password, ...sanitizedUser } = user;
    return sanitizedUser;
  }

  async onModuleDestroy() {
    if (this.client) {
      await this.client.close();
    }
  }
}

module.exports = { UsersService };
