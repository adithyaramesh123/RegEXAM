# Quick Start Guide

## Prerequisites
- Node.js 18+ installed
- MongoDB Atlas account with connection string OR local MongoDB running

## Installation & Running

### Option 1: Quick Start (Both servers in parallel)

Open two terminal windows:

**Terminal 1 - Backend:**
```bash
cd testexam/backend
npm install
node server.js
```

**Terminal 2 - Frontend:**
```bash
cd testexam/frontend
npm install
npm run dev
```

Then open your browser to `http://localhost:5174`

---

## Application Walkthrough

### 1. Home Page
- Landing page with navigation
- Links to Login and Sign Up

### 2. Registration (Sign Up)
**URL:** `http://localhost:5174/signup`

Fill in the form:
- **Full Name:** e.g., "John Doe"
- **Email:** e.g., "john@example.com"
- **Password:** e.g., "password123" (minimum 6 characters)
- **Confirm Password:** Must match password

Click "Register" button
- ✅ Success: Redirects to Dashboard
- ❌ Error: Shows error message (e.g., "Email already registered", "Passwords do not match")

### 3. Dashboard (Protected)
**URL:** `http://localhost:5174/dashboard`

Only accessible after login/registration
- Displays your name and email
- Shows "Welcome, [Your Name]!" greeting
- Click "Logout" button to logout

### 4. Login
**URL:** `http://localhost:5174/login`

Enter credentials:
- **Email:** Your registered email
- **Password:** Your registered password

Click "Login" button
- ✅ Success: Redirects to Dashboard
- ❌ Error: Shows "Invalid email or password"

### 5. Logout
Click "Logout" on Dashboard
- Session destroyed
- Redirected to login page
- Cannot access dashboard without re-logging in

---

## API Testing (Optional)

Use Postman or curl to test API endpoints:

### Register
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }' \
  -c cookies.txt
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }' \
  -b cookies.txt -c cookies.txt
```

### Get Current User
```bash
curl -X GET http://localhost:5000/api/auth/me \
  -b cookies.txt
```

### Logout
```bash
curl -X POST http://localhost:5000/api/auth/logout \
  -b cookies.txt
```

---

## Troubleshooting

### Port 5173/5174 in use
- Kill the process using the port
- Or change PORT in `backend/.env`

### MongoDB Connection Error
- Ensure MongoDB Atlas network access is enabled
- Or use local MongoDB and update connection string
- App still runs, but database features won't work

### CORS Errors
- Ensure `CLIENT_URL` in backend `.env` matches your frontend URL
- Ensure `VITE_API_URL` in frontend `.env` matches backend URL

### Dependencies not installed
```bash
# Backend
cd testexam/backend && npm install

# Frontend
cd testexam/frontend && npm install
```

### Axios/API errors
- Check Network tab in browser DevTools
- Verify backend is running on port 5000
- Check `.env` files for correct URLs

---

## Default Test Account

After first registration, you can use your own account. Example:

**Email:** test@example.com
**Password:** password123

---

## File Structure Overview

```
testexam/
├── backend/              # Node.js/Express server
│   ├── controllers/      # Business logic
│   ├── models/           # Database schemas
│   ├── routes/           # API endpoints
│   ├── middleware/       # Auth middleware
│   ├── utils/            # Helper functions
│   ├── .env              # Configuration
│   └── server.js         # Main server file
│
├── frontend/             # React/Vite application
│   ├── src/
│   │   ├── Components/   # React components
│   │   ├── services/     # API calls
│   │   └── App.jsx       # Main app with routing
│   ├── .env              # Frontend config
│   └── package.json
│
├── README.md             # Full documentation
├── IMPLEMENTATION_SUMMARY.md  # What was built
└── QUICK_START.md        # This file
```

---

## Key Features Demonstrated

✅ User Registration with validation
✅ Secure Password Hashing (bcrypt)
✅ User Login with sessions
✅ Protected Routes/Dashboard
✅ Logout Functionality
✅ Form Validation (frontend & backend)
✅ Error Handling
✅ Responsive UI Design
✅ RESTful API Design
✅ Session Management

---

## Environment Configuration

### Backend `.env`
```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
SESSION_SECRET=your_secret_key
NODE_ENV=development
CLIENT_URL=http://localhost:5174
```

### Frontend `.env`
```env
VITE_API_URL=http://localhost:5000
```

---

## Next Steps

1. **Customize the application** - Change colors, add features
2. **Deploy to production** - Use Vercel (frontend) and Render (backend)
3. **Add more features** - Email verification, password reset, user profile
4. **Database management** - Set up backups, monitoring

---

## Support

For issues or questions, check:
- Terminal error messages
- Browser DevTools Console
- Network tab in DevTools
- MongoDB Atlas connection status

---

**Happy Coding! 🚀**
