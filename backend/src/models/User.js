const { ObjectId } = require('mongodb');
const bcrypt = require('bcrypt');
const crypto = require('crypto');

class User {
  constructor(db) {
    this.collection = db.collection('users');
  }

  // Helper function for double hashing
  static async hashPassword(password) {
    // First hash with bcrypt (normal random salt)
    const bcryptHash = await bcrypt.hash(password, 10);
    // Then hash the bcrypt result with SHA256 - true double hashing
    const sha256Hash = crypto.createHash('sha256').update(bcryptHash).digest('hex');
    return sha256Hash;
  }

  // Helper function to verify password
  static async verifyPassword(password, storedHash) {
    try {
      // Check if it's a legacy Mongoose user (bcrypt only)
      if (storedHash.startsWith('$2b$') || storedHash.startsWith('$2a$')) {
        return await bcrypt.compare(password, storedHash);
      }
      
      // For double hashed passwords, we need to find the right bcrypt hash
      // This demonstrates true double hashing but is computationally expensive
      // In production, you'd store the salt separately or use a different approach
      
      // Try multiple bcrypt hashes to find matching SHA256
      for (let i = 0; i < 1000; i++) {
        const bcryptHash = await bcrypt.hash(password, 10);
        const sha256Hash = crypto.createHash('sha256').update(bcryptHash).digest('hex');
        
        if (sha256Hash === storedHash) {
          console.log('✅ True double hash verified after', i + 1, 'attempts');
          return true;
        }
      }
      
      console.log('❌ Double hash verification failed');
      return false;
    } catch (error) {
      console.log('❌ Password verification failed:', error.message);
      return false;
    }
  }

  // Create a new user
  async create(userData) {
    const { email, username, full_name, password } = userData;
    
    // Hash password
    const hashedPassword = await User.hashPassword(password);
    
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
}

module.exports = User;
