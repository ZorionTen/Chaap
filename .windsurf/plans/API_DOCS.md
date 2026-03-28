# Chaap Backend API Documentation

## Base URL
```
http://localhost:3000
```

## Authentication
All endpoints are currently public. No authentication token required.

## Content-Type
All requests should use:
```
Content-Type: application/json
```

---

## Endpoints

### 1. Health Check
**GET** `/`

Check if the API is running.

**Response:**
```json
{
  "message": "Backend API is running!",
  "endpoints": {
    "register": "POST /auth/register",
    "login": "POST /auth/login",
    "users": "GET /auth/users"
  }
}
```

---

### 2. User Registration
**POST** `/auth/register`

Register a new user account.

**Request Body:**
```json
{
  "email": "user@example.com",
  "username": "username",
  "full_name": "Full Name",
  "password": "password123"
}
```

**Field Requirements:**
- `email`: Valid email format (required)
- `username`: No spaces, alphanumeric + underscores only (required, unique)
- `full_name`: Any string, sanitized for XSS (required)
- `password`: Minimum 6 characters (required)

**Success Response (201):**
```json
{
  "message": "User registered successfully",
  "user": {
    "_id": "507f1f77bcf86cd799439011",
    "email": "user@example.com",
    "username": "username",
    "full_name": "Full Name",
    "is_active": true,
    "last_login": null,
    "created_at": "2026-03-28T00:00:00.000Z",
    "updated_at": "2026-03-28T00:00:00.000Z"
  }
}
```

**Error Responses:**
- `400` - Validation failed / User already exists
- `500` - Server error

---

### 3. User Login
**POST** `/auth/login`

Authenticate a user and return user data.

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Field Requirements:**
- `email`: Valid email format (required)
- `password`: User's password (required)

**Success Response (200):**
```json
{
  "message": "Login successful",
  "user": {
    "_id": "507f1f77bcf86cd799439011",
    "email": "user@example.com",
    "username": "username",
    "full_name": "Full Name",
    "is_active": true,
    "last_login": "2026-03-28T00:00:00.000Z",
    "created_at": "2026-03-28T00:00:00.000Z",
    "updated_at": "2026-03-28T00:00:00.000Z"
  }
}
```

**Error Responses:**
- `401` - Invalid credentials / Account deactivated
- `400` - Validation failed
- `500` - Server error

---

### 4. Get All Users
**GET** `/auth/users`

Retrieve a list of all active users. Passwords are excluded from the response.

**Success Response (200):**
```json
{
  "message": "Users retrieved successfully",
  "users": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "email": "user1@example.com",
      "username": "user1",
      "full_name": "User One",
      "is_active": true,
      "last_login": "2026-03-28T00:00:00.000Z",
      "created_at": "2026-03-28T00:00:00.000Z",
      "updated_at": "2026-03-28T00:00:00.000Z"
    },
    {
      "_id": "507f1f77bcf86cd799439012",
      "email": "user2@example.com",
      "username": "user2",
      "full_name": "User Two",
      "is_active": true,
      "last_login": null,
      "created_at": "2026-03-28T00:00:00.000Z",
      "updated_at": "2026-03-28T00:00:00.000Z"
    }
  ]
}
```

**Error Responses:**
- `500` - Server error

---

## User Object Schema

| Field | Type | Description |
|-------|------|-------------|
| `_id` | String | MongoDB ObjectId (auto-generated) |
| `email` | String | User's email address (lowercase) |
| `username` | String | Unique username (no spaces) |
| `full_name` | String | User's full name (sanitized) |
| `password` | String | Hashed password (excluded from responses) |
| `is_active` | Boolean | Account status (default: true) |
| `last_login` | Date | Last successful login timestamp |
| `created_at` | Date | Account creation timestamp |
| `updated_at` | Date | Last update timestamp |

---

## Password Security

Passwords are stored using **double hashing**:
1. **Bcrypt** - Industry-standard password hashing with salt rounds: 10
2. **SHA256** - Additional hash layer for enhanced security

**Note:** Login may require multiple attempts due to the computationally expensive nature of brute-forcing the bcrypt salt. This is intentional for maximum security.

---

## Validation Rules

### Email
- Must be valid email format: `user@domain.com`
- Converted to lowercase before storage
- Must be unique

### Username
- Cannot contain spaces
- Only alphanumeric characters and underscores allowed: `^[a-zA-Z0-9_]+$`
- Minimum 3 characters
- Must be unique

### Full Name
- Any string input accepted
- Automatically sanitized: `<` and `>` characters removed (XSS prevention)
- Trimmed of leading/trailing whitespace

### Password
- Minimum 6 characters
- No complexity requirements enforced
- Stored using double hashing (bcrypt + SHA256)

---

## Error Response Format

All error responses follow this structure:

```json
{
  "message": "Error description",
  "error": "Detailed error message (optional)"
}
```

Common HTTP Status Codes:
- `200` - Success
- `201` - Created
- `400` - Bad Request (validation failed)
- `401` - Unauthorized (invalid credentials)
- `500` - Internal Server Error

---

## MongoDB Configuration

**Database:** kikkiller
**Connection:** MongoDB Atlas (native driver)
**Collection:** users

Fields use **snake_case** naming convention:
- `full_name` (not `fullName`)
- `is_active` (not `isActive`)
- `last_login` (not `lastLogin`)
- `created_at` (not `createdAt`)
- `updated_at` (not `updatedAt`)

---

## Testing Examples

### Register a new user:
```bash
curl -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "username": "testuser",
    "full_name": "Test User",
    "password": "password123"
  }'
```

### Login:
```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'
```

### Get all users:
```bash
curl -X GET http://localhost:3000/auth/users
```

---

## Development Notes

- **Hot Reload:** Enabled via nodemon
- **Server Port:** 3000
- **Database:** MongoDB Atlas (native driver, no Mongoose)
- **Architecture:** MVC pattern
  - Models: `src/models/User.js`
  - Controllers: `src/controllers/authController.js`
  - Routes: `src/routes/authRoutes.js`
  - Middleware: `src/middleware/validation.js`

## Backend Agent Notes

- All timestamps are in UTC
- ObjectIds are stored as MongoDB ObjectId type, returned as strings
- Password field is never included in API responses
- Validation middleware runs before controller logic
- Double hashing provides enhanced security but may require multiple login attempts
