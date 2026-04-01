require('dotenv').config();

module.exports = {
  mongodb: {
    username: process.env.MONGODB_USERNAME,
    password: process.env.MONGODB_PASSWORD,
    url: process.env.MONGODB_URL,
    appName: process.env.MONGODB_APP_NAME,
    databaseName: process.env.DATABASE_NAME || 'kikkiller',
    ssl: true,
    replicaSet: process.env.MONGODB_REPLICA_SET || 'atlas-120gt9-shard-0',
    authSource: process.env.MONGODB_AUTH_SOURCE || 'admin'
  },
  jwt: {
    secret: process.env.JWT_SECRET,
    expiresIn: process.env.JWT_EXPIRES_IN || '7d'
  },
  server: {
    port: parseInt(process.env.PORT, 10) || 3000,
    nodeEnv: process.env.NODE_ENV || 'development'
  }
};
