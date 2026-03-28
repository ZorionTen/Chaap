module.exports = {
  mongodb: {
    username: 'zorion',
    password: 'ZedTenDas',
    url: 'cluster0-shard-00-00.t8zlk.mongodb.net:27017,cluster0-shard-00-01.t8zlk.mongodb.net:27017,cluster0-shard-00-02.t8zlk.mongodb.net:27017',
    appName: 'Cluster0',
    databaseName: 'kikkiller',
    ssl: true,
    replicaSet: 'atlas-120gt9-shard-0',
    authSource: 'admin'
  },
  jwt: {
    secret: 'dev-secret-key-change-this-in-production',
    expiresIn: '7d'
  },
  server: {
    port: 3000,
    nodeEnv: 'development'
  }
};
