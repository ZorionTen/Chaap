# Chaap Backend API Documentation

**Base URL:** `http://localhost:3000`

---

## Endpoints Overview

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Health check |
| POST | `/auth/register` | Register new user |
| POST | `/auth/login` | Login user |
| GET | `/auth/users` | Get all active users |

---

## 1. Health Check

**GET /**

Returns API status and available endpoints.

### Response (200 OK)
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

## 2. Register User

**POST /auth/register**

Creates a new user account.

### Request Headers
| Header | Value |
|--------|-------|
| Content-Type | `application/json` |

### Request Body
| Field | Type | Required | Validation Rules |
|-------|------|----------|------------------|
| `email` | string | Yes | Valid email format (`/^[^\s@]+@[^\s@]+\.[^\s@]+$/`) |
| `username` | string | Yes | 3+ chars, alphanumeric + underscores only, no spaces |
| `full_name` | string | Yes | 2+ chars after trim |
| `password` | string | Yes | Min 8 chars, at least one uppercase, one lowercase, one number |

### Request Example
```json
{
  "email": "user@example.com",
  "username": "john_doe",
  "full_name": "John Doe",
  "password": "securepassword123"
}
```

### Success Response (201 Created)
```json
{
  "message": "User registered successfully",
  "user": {
    "_id": "507f1f77bcf86cd799439011",
    "email": "user@example.com",
    "username": "john_doe",
    "full_name": "John Doe",
    "is_active": true,
    "last_login": null,
    "created_at": "2024-01-15T10:30:00.000Z",
    "updated_at": "2024-01-15T10:30:00.000Z"
  }
}
```

### Error Responses

**400 Bad Request - Validation Failed**
```json
{
  "message": "Validation failed",
  "errors": [
    "Password must be at least 8 characters long",
    "Password must contain at least one uppercase letter, one lowercase letter, and one number"
  ]
}
```

**500 Internal Server Error**
```json
{
  "message": "Registration failed"
}
```

**400 Bad Request - Duplicate User**
```json
{
  "message": "User with this email already exists"
}
```
or
```json
{
  "message": "Username already taken"
}
```

---

## 3. Login User

**POST /auth/login**

Authenticates a user and returns user data.

### Request Headers
| Header | Value |
|--------|-------|
| Content-Type | `application/json` |

### Request Body
| Field | Type | Required | Validation Rules |
|-------|------|----------|------------------|
| `email` | string | Yes | Valid email format |
| `password` | string | Yes | Required |

### Request Example
```json
{
  "email": "user@example.com",
  "password": "securepassword123"
}
```

### Success Response (200 OK)
```json
{
  "message": "Login successful",
  "user": {
    "_id": "507f1f77bcf86cd799439011",
    "email": "user@example.com",
    "username": "john_doe",
    "full_name": "John Doe",
    "is_active": true,
    "last_login": "2024-01-15T10:35:00.000Z",
    "created_at": "2024-01-15T10:30:00.000Z",
    "updated_at": "2024-01-15T10:35:00.000Z"
  }
}
```

### Error Responses

**400 Bad Request - Validation Failed**
```json
{
  "message": "Validation failed",
  "errors": [
    "Email is required",
    "Invalid email format",
    "Password is required"
  ]
}
```

**401 Unauthorized - Invalid Credentials**
```json
{
  "message": "Invalid credentials"
}
```

**401 Unauthorized - Account Deactivated**
```json
{
  "message": "Account is deactivated"
}
```

**500 Internal Server Error**
```json
{
  "message": "Login failed"
}
```

---

## 4. Get All Users

**GET /auth/users**

Retrieves all active users (password field excluded).

### Success Response (200 OK)
```json
{
  "message": "Users retrieved successfully",
  "users": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "email": "user1@example.com",
      "username": "john_doe",
      "full_name": "John Doe",
      "is_active": true,
      "last_login": "2024-01-15T10:35:00.000Z",
      "created_at": "2024-01-15T10:30:00.000Z",
      "updated_at": "2024-01-15T10:30:00.000Z"
    },
    {
      "_id": "507f1f77bcf86cd799439022",
      "email": "user2@example.com",
      "username": "jane_doe",
      "full_name": "Jane Doe",
      "is_active": true,
      "last_login": "2024-01-15T09:20:00.000Z",
      "created_at": "2024-01-14T08:15:00.000Z",
      "updated_at": "2024-01-15T09:20:00.000Z"
    }
  ]
}
```

### Error Response (500)
```json
{
  "message": "Failed to get users"
}
```

---

## Data Models

### User Object

| Field | Type | Description |
|-------|------|-------------|
| `_id` | string | MongoDB ObjectId (as string) |
| `email` | string | User's email address (lowercase, unique) |
| `username` | string | Username (unique, alphanumeric + underscores) |
| `full_name` | string | User's display name (sanitized) |
| `is_active` | boolean | Account status (true = active) |
| `last_login` | string\|null | ISO timestamp of last login |
| `created_at` | string | ISO timestamp of account creation |
| `updated_at` | string | ISO timestamp of last update |

**Note:** `password` field is never returned in API responses.

---

## Validation Rules Summary

### Email
- Must be a valid email format
- Regex: `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`

### Username
- Minimum 3 characters
- No spaces allowed
- Only alphanumeric characters and underscores (`[a-zA-Z0-9_]+`)
- Must be unique

### Full Name
- Minimum 2 characters after trimming
- HTML characters `<` and `>` are stripped for security

### Password
- Minimum 8 characters
- Must contain at least one uppercase letter, one lowercase letter, and one number
- Stored with bcrypt (12 rounds)

---

## Frontend Integration Notes

### Base URL Configuration
```javascript
const API_BASE_URL = 'http://localhost:3000';
```

### Example Fetch Calls

**Register:**
```javascript
const response = await fetch(`${API_BASE_URL}/auth/register`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    email: 'user@example.com',
    username: 'john_doe',
    full_name: 'John Doe',
    password: 'securepassword123'
  })
});
const data = await response.json();
```

**Login:**
```javascript
const response = await fetch(`${API_BASE_URL}/auth/login`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    email: 'user@example.com',
    password: 'securepassword123'
  })
});
const data = await response.json();
```

**Get Users:**
```javascript
const response = await fetch(`${API_BASE_URL}/auth/users`);
const data = await response.json();
```

---

## Server Configuration

- **Framework:** NestJS 11
- **Port:** 3000
- **Database:** MongoDB Atlas (cluster: `Cluster0`, database: `kikkiller`)
- **CORS:** Enabled
- **Password hashing:** bcrypt 12 rounds
- **Validation:** password min 8 characters, uppercase + lowercase + number required
- **Authentication:** Currently session-less (no JWT tokens issued, though JWT config exists)
