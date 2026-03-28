// App configuration - API and environment settings
// Server address and other env-specific data is configurable here

const config = {
  // API Configuration
  api: {
    baseURL: process.env.EXPO_PUBLIC_API_URL || 'http://localhost:3000',
    timeout: 30000,
    headers: {
      'Content-Type': 'application/json',
    },
  },

  // App Settings
  app: {
    name: 'Chaap',
    version: '1.0.0',
  },

  // Storage Keys
  storage: {
    authToken: '@chaap_auth_token',
    userData: '@chaap_user_data',
  },
};

export default config;
