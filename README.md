# Full-Stack Authentication Application

A complete authentication system built with React, Node.js, Express, MongoDB, and bcrypt.

## Features

### Frontend (React + Vite)
- ✅ Registration page with form validation
  - Name field
  - Email field with format validation
  - Password field (minimum 6 characters)
  - Confirm Password field with matching validation
  - Register button with loading state
  - Error/success messages
- ✅ Login page
  - Email and password inputs
  - Form validation
  - Loading state
  - Error handling
- ✅ Dashboard (Protected Route)
  - Displays user information
  - Logout button
  - Session-based access control
- ✅ React Router navigation
- ✅ Axios API communication with credentials
- ✅ Environment variables configuration
- ✅ Responsive UI with gradient design

### Backend (Node.js + Express)
- ✅ Express server on port 5000
- ✅ MongoDB Atlas integration
- ✅ RESTful API endpoints:
  - `POST /api/auth/register` - User registration
  - `POST /api/auth/login` - User login
  - `GET /api/auth/me` - Get current user (protected)
  - `POST /api/auth/logout` - Logout
- ✅ Express-session configuration
- ✅ MongoDB session store (connect-mongo)
- ✅ bcrypt password hashing
- ✅ Input validation utilities
- ✅ Auth middleware for protected routes
- ✅ Error handling
- ✅ CORS configuration
- ✅ Environment variables

## Project Structure

```
testexam/
├── backend/
│   ├── controllers/
│   │   └── authController.js      # Auth logic
│   ├── middleware/
│   │   └── auth.js                # Authentication middleware
│   ├── models/
│   │   └── User.js                # User schema with bcrypt
│   ├── routes/
│   │   └── authRoutes.js          # Auth endpoints
│   ├── utils/
│   │   └── validators.js          # Input validation
│   ├── server.js                  # Express server setup
│   ├── .env                       # Environment variables
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── Components/
    │   │   ├── Login.jsx          # Login form
    │   │   ├── Login.css
    │   │   ├── Signup.jsx         # Registration form
    │   │   ├── Signup.css
    │   │   ├── Dashboard.jsx      # Protected dashboard
    │   │   ├── Dashboard.css
    │   │   ├── ProtectedRoute.jsx # Route protection
    │   │   └── Home.jsx           # Home page
    │   ├── services/
    │   │   └── authService.js     # Axios API calls
    │   ├── App.jsx                # Main app with routing
    │   ├── App.css
    │   └── main.jsx
    ├── .env                       # Frontend environment
    └── package.json
```

## Setup Instructions

### Prerequisites
- Node.js 18+
- MongoDB Atlas account (or local MongoDB)
- npm or yarn

### Backend Setup

1. Navigate to backend directory:
```bash
cd testexam/backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file with:
```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
SESSION_SECRET=your_secret_key_here
NODE_ENV=development
CLIENT_URL=http://localhost:5174
```

4. Start the server:
```bash
npm start
# or
node server.js
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd testexam/frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file with:
```env
VITE_API_URL=http://localhost:5000
```

4. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:5174`

## API Documentation

### Authentication Endpoints

#### Register User
```
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}

Response: 201 Created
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

Response: 200 OK
{
  "message": "Login successful",
  "user": {
    "id": "user_id",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

#### Get Current User (Protected)
```
GET /api/auth/me
Authorization: Required (Session Cookie)

Response: 200 OK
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

Response: 200 OK
{
  "message": "Logout successful"
}
```

## Key Features

### Security
- Passwords hashed with bcrypt (10 salt rounds)
- Session-based authentication
- HTTP-only cookies
- CORS protection
- Input validation on both frontend and backend
- Duplicate email prevention

### User Experience
- Loading states during API calls
- Clear error messages
- Form validation before submission
- Automatic redirect after successful login
- Protected routes that redirect to login
- Clean, modern UI with gradient styling

### Technical Stack
- **Frontend**: React 19, Vite, React Router DOM, Axios
- **Backend**: Node.js, Express.js, MongoDB, Mongoose, bcrypt
- **Session**: express-session with MongoDB store
- **Validation**: Custom validators
- **Styling**: CSS3 with gradients and animations

## Testing the Application

1. Open `http://localhost:5174` in your browser
2. Click "Sign Up" to create a new account
3. Enter your details and register
4. You'll be redirected to the dashboard
5. Click "Logout" to logout
6. Login with your credentials
7. Access the protected dashboard

## Error Handling

The application handles various error scenarios:
- Invalid email format
- Password mismatch
- Duplicate email registration
- Missing required fields
- MongoDB connection errors
- Session validation errors

## Environment Variables

### Backend (.env)
- `PORT` - Server port (default: 5000)
- `MONGODB_URI` - MongoDB connection string
- `SESSION_SECRET` - Secret key for session encryption
- `NODE_ENV` - Environment mode (development/production)
- `CLIENT_URL` - Frontend URL for CORS

### Frontend (.env)
- `VITE_API_URL` - Backend API URL

## Deployment Considerations

For production deployment:
1. Change `SESSION_SECRET` to a strong random string
2. Set `NODE_ENV=production`
3. Use a secure MongoDB Atlas connection
4. Enable HTTPS
5. Set `cookie.secure=true` in session config
6. Deploy to services like Vercel (frontend) and Render/Railway (backend)

## Troubleshooting

**MongoDB Connection Error**
- Ensure MongoDB Atlas is accessible or local MongoDB is running
- Check connection string in .env
- Verify network access in MongoDB Atlas

**CORS Errors**
- Ensure `CLIENT_URL` matches your frontend URL
- Check that credentials are enabled in axios

**Port Already in Use**
- Change PORT in .env
- Or kill the process using the port

## Future Enhancements
- Email verification
- Password reset functionality
- User profile management
- OAuth integration
- Two-factor authentication
- Rate limiting
- Refresh tokens

## License

ISC

## Author

Created as a learning project demonstrating full-stack authentication with modern technologies.
