const { plainToClass, Transform } = require('class-transformer');
const { IsString, IsOptional, IsIn } = require('class-validator');

class EnvironmentVariables {
  @IsString()
  MONGODB_USERNAME;

  @IsString()
  MONGODB_PASSWORD;

  @IsString()
  MONGODB_URL;

  @IsString()
  @IsOptional()
  MONGODB_APP_NAME;

  @IsString()
  @IsOptional()
  DATABASE_NAME = 'chat_app';

  @IsString()
  JWT_SECRET;

  @IsString()
  @IsOptional()
  JWT_EXPIRES_IN = '7d';

  @IsString()
  @IsOptional()
  @Transform(({ value }) => value || '3000')
  PORT = '3000';

  @IsString()
  @IsOptional()
  @IsIn(['development', 'production', 'test'])
  NODE_ENV = 'development';
}

function validate(config) {
  const validatedConfig = plainToClass(EnvironmentVariables, config, {
    enableImplicitConversion: true,
  });

  return validatedConfig;
}

module.exports = { EnvironmentVariables, validate };