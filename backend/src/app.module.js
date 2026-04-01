const { Module } = require('@nestjs/common');
const { ConfigModule } = require('@nestjs/config');
const configuration = require('./config/configuration');

const { AuthModule } = require('./modules/auth/auth.module');
const { UsersModule } = require('./modules/users/users.module');

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [configuration],
    }),
    AuthModule,
    UsersModule,
  ],
  controllers: [],
  providers: [],
})
class AppModule {}

module.exports = { AppModule };
