# Backend - Authentication API

A robust Node.js/Express backend API for user authentication with MongoDB and bcrypt password hashing.

## Features

- User registration with validation
- Secure user login with password hashing
- Session-based authentication
- Protected API endpoints
- MongoDB Atlas integration
- Express-session with MongoDB store
- CORS support
- Comprehensive error handling
- RESTful API design

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB (Atlas)
- **Authentication:** Express-session + bcrypt
- **Validation:** Custom validators

## Prerequisites

- Node.js 18+
- MongoDB Atlas account (or local MongoDB)

## Installation

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file (copy from `.env.example`):
```bash
cp .env.example .env
```

3. Update `.env` with your MongoDB URI and configuration

## Running

### Development
```bash
node server.js
```

### With npm start
```bash
npm start
```

The server will run on `http://localhost:5000`

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| PORT | No | Server port (default: 5000) |
| MONGODB_URI | Yes | MongoDB connection string |
| SESSION_SECRET | Yes | Secret for session encryption |
| NODE_ENV | No | Environment mode (development/production) |
| CLIENT_URL | No | Frontend URL for CORS (default: http://localhost:5174) |

## API Endpoints

### Public Routes

#### Register User
```
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:** `201 Created`
```json
{
  "message": "Registration successful",
  "user": {
    "id": "user_id",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

#### Login User
```
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:** `200 OK`
```json
{
  "message": "Login successful",
  "user": {
    "id": "user_id",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

### Protected Routes

#### Get Current User
```
GET /api/auth/me
Authorization: Session Cookie (automatic)
```

**Response:** `200 OK`
```json
{
  "user": {
    "id": "user_id",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

#### Logout User
```
POST /api/auth/logout
```

**Response:** `200 OK`
```json
{
  "message": "Logout successful"
}
```

## Project Structure

```
backend/
├── controllers/
│   └── authController.js       # Authentication logic
├── middleware/
│   └── auth.js                 # Auth middleware
├── models/
│   └── User.js                 # User schema & model
├── routes/
│   └── authRoutes.js           # API routes
├── utils/
│   └── validators.js           # Input validation
├── server.js                   # Server setup
├── .env                        # Environment config
├── .env.example                # Environment template
└── package.json
```

## Input Validation

### Registration
- **Name:** Required, minimum 2 characters
- **Email:** Required, valid email format
- **Password:** Required, minimum 6 characters

### Login
- **Email:** Required, valid email format
- **Password:** Required

## Security Features

- Passwords hashed with bcrypt (10 salt rounds)
- Session-based authentication
- HTTP-only cookies
- CORS protection
- Input validation
- Duplicate email prevention
- Error handling without exposing sensitive info

## Error Handling

| Status | Error | Description |
|--------|-------|-------------|
| 400 | Bad Request | Invalid input or validation failed |
| 401 | Unauthorized | Invalid credentials or not authenticated |
| 409 | Conflict | Email already registered |
| 500 | Server Error | Unexpected server error |

## Testing

### Using curl

**Register:**
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"John","email":"john@test.com","password":"pass123"}' \
  -c cookies.txt
```

**Login:**
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@test.com","password":"pass123"}' \
  -b cookies.txt -c cookies.txt
```

**Get User:**
```bash
curl -X GET http://localhost:5000/api/auth/me -b cookies.txt
```

**Logout:**
```bash
curl -X POST http://localhost:5000/api/auth/logout -b cookies.txt
```

### Using Postman

1. Import endpoints from above
2. Set Content-Type to application/json
3. For protected routes, ensure cookies are saved between requests
4. Check "Send Cookies" in request settings

## Deployment

### Render.com

1. Connect GitHub repository
2. Set Environment Variables:
   - MONGODB_URI
   - SESSION_SECRET
   - NODE_ENV=production
   - CLIENT_URL
3. Build Command: `npm install`
4. Start Command: `node server.js`

### Other Services

- Heroku
- Railway
- AWS Elastic Beanstalk
- Google Cloud Run

## Production Checklist

- [ ] Change SESSION_SECRET to random string
- [ ] Set NODE_ENV=production
- [ ] Enable HTTPS in cookies
- [ ] Update CLIENT_URL to production frontend
- [ ] Set up MongoDB backups
- [ ] Enable rate limiting
- [ ] Monitor error logs
- [ ] Test all endpoints

## License

ISC

## Support

For issues:
1. Check error logs
2. Verify MongoDB connection
3. Ensure environment variables are set
4. Check backend/frontend URL configuration
