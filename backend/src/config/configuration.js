module.exports = () => {
  const username = process.env.MONGODB_USERNAME;
  const password = process.env.MONGODB_PASSWORD;
  const url = process.env.MONGODB_URL;
  const appName = process.env.MONGODB_APP_NAME;
  const databaseName = process.env.DATABASE_NAME || 'chat_app';
  
  // Construct MongoDB URI from separate components
  const constructMongoUri = (username, password, url, appName) => {
    if (!username || !password || !url) {
      throw new Error('Missing required MongoDB configuration components');
    }
    
    return `mongodb+srv://${username}:${password}@${url}/?appName=${appName}`;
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
      fullUri: constructMongoUri(username, password, url, appName),
    },
    
    jwt: {
      secret: process.env.JWT_SECRET,
      expiresIn: process.env.JWT_EXPIRES_IN || '7d',
    },
  };
};