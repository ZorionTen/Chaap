const { Controller, Post, Get, Body, HttpCode, HttpStatus, UsePipes, Inject } = require('@nestjs/common');
const { AuthService } = require('./auth.service');
const { validateRegistration, validateLogin, ValidationPipe } = require('../../common/pipes/validation.pipe');

@Controller('auth')
class AuthController {
  constructor(@Inject(AuthService) authService) {
    this.authService = authService;
  }

  @Post('register')
  @UsePipes(new ValidationPipe(validateRegistration))
  async register(req) {
    try {
      return await this.authService.register(req.body);
    } catch (error) {
      if (error.code === 11000) {
        const field = Object.keys(error.keyPattern)[0];
        throw new BadRequestException(
          `${field === 'email' ? 'Email' : 'Username'} already exists`
        );
      }
      throw error;
    }
  }

  @Post('login')
  @HttpCode(HttpStatus.OK)
  @UsePipes(new ValidationPipe(validateLogin))
  async login(req) {
    return await this.authService.login(req.body);
  }

  @Get('users')
  async getAllUsers() {
    return await this.authService.getAllUsers();
  }
}

module.exports = { AuthController };
