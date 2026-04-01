const { NestFactory } = require('@nestjs/core');
const { ValidationPipe } = require('@nestjs/common');
const { AppModule } = require('./app.module');

async function bootstrap() {
  try {
    const app = await NestFactory.create(AppModule);

    // Global validation pipe
    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
      }),
    );

    // CORS configuration
    app.enableCors({
      origin: process.env.FRONTEND_URL || 'http://localhost:3000',
      credentials: true,
    });

    const port = process.env.PORT || 3000;
    await app.listen(port);

    console.log(`🚀 NestJS application is running on http://localhost:${port}`);
    console.log('📝 Available endpoints:');
    console.log('   POST /auth/register - Register new user');
    console.log('   POST /auth/login - Login user');
    console.log('   GET /auth/users - Get all users');
    console.log('   GET / - Health check');
  } catch (error) {
    console.error('❌ Failed to start application:', error.message);
    process.exit(1);
  }
}

bootstrap();

module.exports = { bootstrap };
