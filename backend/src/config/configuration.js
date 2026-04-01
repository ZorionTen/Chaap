const { MongoClient } = require('mongodb');

module.exports = () => {
  const username = process.env.MONGODB_USERNAME;
  const password = process.env.MONGODB_PASSWORD;
  const url = process.env.MONGODB_URL;
  const appName = process.env.MONGODB_APP_NAME;
  const databaseName = process.env.DATABASE_NAME || 'chat_app';
  const replicaSet = process.env.MONGODB_REPLICA_SET || 'atlas-120gt9-shard-0';
  const authSource = process.env.MONGODB_AUTH_SOURCE || 'admin';
  
  // Construct MongoDB URI from separate components
  const constructMongoUri = (username, password, url, appName, replicaSet, authSource) => {
    if (!username || !password || !url) {
      throw new Error('Missing required MongoDB configuration components');
    }
    
    return `mongodb://${username}:${password}@${url}/?ssl=true&replicaSet=${replicaSet}&authSource=${authSource}&appName=${appName}`;
  };

  return {
    port: parseInt(process.env.PORT, 10) || 3000,
    nodeEnv: process.env.NODE_ENV || 'development',
    
    database: {
      username,
      password,
      url,
      appName,
      name: databaseName,
      replicaSet,
      authSource,
      fullUri: constructMongoUri(username, password, url, appName, replicaSet, authSource),
    },
    
    jwt: {
      secret: process.env.JWT_SECRET,
      expiresIn: process.env.JWT_EXPIRES_IN || '7d',
    },
  };
};