# Chaap Backend - Secure Version

A secure Node.js/Express backend API for the Chaap application with MongoDB integration.

## 🔒 Security Improvements

This version includes critical security fixes:

- ✅ **Removed hardcoded credentials** - All sensitive data now uses environment variables
- ✅ **Fixed password hashing** - Replaced dangerous double hashing with secure bcrypt (12 rounds)
- ✅ **Enhanced input validation** - Stronger password requirements and better sanitization
- ✅ **Improved error handling** - No internal error exposure to clients
- ✅ **Environment-based configuration** - Production-ready config management

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- MongoDB database
- Environment variables configured

### Installation

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables:
```bash
cp .env.example .env
# Edit .env with your actual credentials
```

3. Start the server:
```bash
# Development
npm run start:dev

# Production
npm start
```

The server will start on `http://localhost:3000`

## 📡 API Endpoints

### Authentication
- `POST /auth/register` - Register new user
- `POST /auth/login` - Login user
- `GET /auth/users` - Get all active users

### Health Check
- `GET /` - Server health check

## 🔧 Configuration

### Environment Variables

Create a `.env` file with the following variables:

```env
# MongoDB Configuration
MONGODB_USERNAME=your_mongodb_username
MONGODB_PASSWORD=your_mongodb_password
MONGODB_URL=cluster.mongodb.net
MONGODB_APP_NAME=Cluster0
DATABASE_NAME=your_database_name
MONGODB_REPLICA_SET=your_replica_set
MONGODB_AUTH_SOURCE=admin

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRES_IN=7d

# Application Configuration
PORT=3000
NODE_ENV=development
```

## 🛡️ Security Features

### Password Requirements
- Minimum 8 characters
- At least one uppercase letter
- At least one lowercase letter
- At least one number

### Input Validation
- Email format validation
- Username alphanumeric with underscores only
- XSS protection for full names
- Comprehensive error messages without exposing internals

### Database Security
- Secure bcrypt hashing with 12 salt rounds
- Password fields excluded from user queries
- Proper MongoDB connection handling

## 📁 Project Structure

```
src/
├── config.js                 # Environment-based configuration
├── main.secure.js           # Secure server entry point
├── controllers/
│   └── authController.secure.js  # Auth controllers
├── models/
│   └── User.secure.js       # Secure user model
├── routes/
│   └── authRoutes.secure.js # Auth routes
└── middleware/
    └── validation.secure.js # Input validation middleware
```

## 🔄 Available Scripts

- `npm start` - Start secure server
- `npm run start:dev` - Start with nodemon for development
- `npm run start:original` - Start original version (for comparison)
- `npm test` - Run tests
- `npm run format` - Format code with prettier

## 🚨 Important Security Notes

1. **Never commit `.env` file** - It contains sensitive credentials
2. **Change JWT secret** before deploying to production
3. **Use strong MongoDB credentials** in production
4. **Enable MongoDB authentication** and network security
5. **Consider implementing rate limiting** for auth endpoints

## 🔄 Migration from Original Version

The secure version maintains API compatibility with the original while fixing security issues. To migrate:

1. Update your environment variables
2. Replace `main.simple.js` with `main.secure.js` in your deployment
3. Test all authentication flows

## 🐛 Troubleshooting

### Server won't start
- Check your `.env` file configuration
- Ensure MongoDB credentials are correct
- Verify database connectivity

### Authentication issues
- Ensure password meets new requirements
- Check email format validation
- Verify database connection

## 📝 Development Notes

- The original files are preserved with `.secure` suffix for the fixed versions
- NestJS modules are available but not currently used due to decorator complexity
- The secure Express version provides the same functionality with better reliability

## 🤝 Contributing

When contributing to this project:
1. Never commit sensitive data
2. Follow security best practices
3. Test authentication flows thoroughly
4. Update documentation for any API changes

## 📄 License

UNLICENSED
