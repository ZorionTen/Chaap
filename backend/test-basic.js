// Basic test to check if NestJS can start without database
process.env.MONGODB_URI = 'mongodb://localhost:27017/test';
process.env.DATABASE_NAME = 'test';
process.env.JWT_SECRET = 'test-secret';
process.env.JWT_EXPIRES_IN = '7d';
process.env.PORT = '3001';
process.env.NODE_ENV = 'development';

const { NestFactory } = require('@nestjs/core');
const { AppModule } = require('./src/app.module');

async function bootstrap() {
  try {
    console.log('Starting NestJS application...');
    const app = await NestFactory.create(AppModule);
    await app.listen(3001);
    console.log('Application started successfully on port 3001!');
  } catch (error) {
    console.error('Failed to start application:', error.message);
  }
}

bootstrap();
