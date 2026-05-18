const { Injectable, Inject, BadRequestException, UnauthorizedException } = require('@nestjs/common');
const { UsersService } = require('../users/users.service');

@Injectable()
class AuthService {
  constructor(@Inject(UsersService) usersService) {
    this.usersService = usersService;
  }

  async register(userData) {
    const { email, username, full_name, password } = userData;
    
    // Check if user already exists by email
    const existingUserByEmail = await this.usersService.findByEmail(email);
    if (existingUserByEmail) {
      throw new BadRequestException('User with this email already exists');
    }
    
    // Check if username already exists
    const existingUserByUsername = await this.usersService.findByUsername(username);
    if (existingUserByUsername) {
      throw new BadRequestException('Username already taken');
    }
    
    // Create new user
    const user = await this.usersService.create({
      email,
      username,
      full_name,
      password
    });
    
    console.log(`✅ New user registered: ${email}`);
    
    return {
      message: 'User registered successfully',
      user: UsersService.sanitizeUser(user)
    };
  }

  async login(loginData) {
    const { email, password } = loginData;
    
    // Find user by email
    const user = await this.usersService.findByEmail(email);
    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }
    
    // Check if user is active
    if (!user.is_active) {
      throw new UnauthorizedException('Account is deactivated');
    }
    
    // Verify password
    const isPasswordValid = await UsersService.verifyPassword(password, user.password);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid credentials');
    }
    
    // Update last login
    await this.usersService.updateLastLogin(user._id);
    
    console.log(`✅ User logged in: ${email}`);
    
    return {
      message: 'Login successful',
      user: UsersService.sanitizeUser(user)
    };
  }

  async getAllUsers() {
    const users = await this.usersService.findAllActive();
    
    return {
      message: 'Users retrieved successfully',
      users: users
    };
  }
}

module.exports = { AuthService };
