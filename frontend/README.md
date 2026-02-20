# Frontend - Authentication UI

A modern React/Vite application for user authentication with a clean, responsive design.

## Features

- User registration with form validation
- User login with session management
- Protected dashboard for authenticated users
- Logout functionality
- Protected routes that require authentication
- Responsive design
- Error and success message handling
- Loading states for async operations
- Clean, professional UI with gradients

## Tech Stack

- **Framework:** React 19
- **Build Tool:** Vite
- **Routing:** React Router DOM
- **HTTP Client:** Axios
- **Styling:** CSS3 with gradients and animations

## Prerequisites

- Node.js 18+
- Backend API running on `http://localhost:5000`

## Installation

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file (copy from `.env.example`):
```bash
cp .env.example .env
```

3. Update `.env` with your backend API URL

## Running

### Development
```bash
npm run dev
```

The application will run on `http://localhost:5174`

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| VITE_API_URL | Yes | Backend API URL (default: http://localhost:5000) |

## Project Structure

```
frontend/
├── src/
│   ├── Components/
│   │   ├── Home.jsx           # Landing page
│   │   ├── Home.css
│   │   ├── Login.jsx          # Login form
│   │   ├── Login.css
│   │   ├── Signup.jsx         # Registration form
│   │   ├── Signup.css
│   │   ├── Dashboard.jsx      # Protected dashboard
│   │   ├── Dashboard.css
│   │   └── ProtectedRoute.jsx # Route guard
│   ├── services/
│   │   └── authService.js     # API integration
│   ├── App.jsx                # Main app & routing
│   ├── App.css
│   ├── main.jsx               # Entry point
│   └── index.css
├── .env                       # Environment config
├── .env.example               # Environment template
├── vite.config.js             # Vite configuration
├── package.json
└── README.md
```

## Pages

### Home (`/`)
- Landing page
- Navigation to Login and Sign Up
- Welcoming introduction

### Sign Up (`/signup`)
- Registration form
- Fields: Name, Email, Password, Confirm Password
- Input validation
- Link to login page

### Login (`/login`)
- Login form
- Fields: Email, Password
- Input validation
- Link to sign up page

### Dashboard (`/dashboard`)
- Protected route (requires authentication)
- Displays user information
- Logout button
- Redirects to login if not authenticated

## Components

### Home.jsx
Landing page with navigation links to login and signup.

### Signup.jsx
Registration form with:
- Name validation (min 2 characters)
- Email validation
- Password validation (min 6 characters)
- Password confirmation matching
- Success/error messages
- Loading state

### Login.jsx
Login form with:
- Email and password inputs
- Form validation
- Success/error messages
- Loading state
- Session creation on success

### Dashboard.jsx
Protected dashboard displaying:
- Welcome message with user name
- User information (name, email)
- Logout button
- Navigation bar

### ProtectedRoute.jsx
Route wrapper that:
- Checks if user is authenticated
- Redirects to login if not
- Shows loading state while checking
- Displays protected component if authenticated

## Form Validation

### Registration
- **Name:** Required, minimum 2 characters
- **Email:** Required, valid email format
- **Password:** Required, minimum 6 characters
- **Confirm Password:** Must match password

### Login
- **Email:** Required, valid email format
- **Password:** Required

## API Integration

All API calls are made through `authService.js`:

```javascript
// Register
authService.register({ name, email, password })

// Login
authService.login(email, password)

// Get current user
authService.getCurrentUser()

// Logout
authService.logout()
```

## Styling

The application uses:
- **Color Scheme:** Purple gradient (#667eea to #764ba2)
- **Typography:** Segoe UI, Tahoma, Geneva
- **Spacing:** Consistent padding and margins
- **Animations:** Smooth transitions and hover effects
- **Responsive:** Mobile-friendly design

## User Flow

1. **Landing Page** - Welcome and introduction
2. **Sign Up** - Create new account
3. **Login** - Access with existing account
4. **Dashboard** - View user info (protected)
5. **Logout** - End session and return to login

## Error Handling

The app handles:
- Invalid email format
- Password mismatch
- Missing required fields
- Duplicate email registration
- Invalid credentials
- API/network errors
- Session expiration

## Authentication Flow

1. User registers/logs in
2. Backend creates session
3. Session stored in MongoDB
4. Session cookie sent to frontend
5. Frontend stores cookie (automatic with Axios)
6. Protected routes check authentication
7. Logout destroys session

## Development Tips

### Debug Mode
- Open browser DevTools (F12)
- Check Network tab for API calls
- Check Console for errors
- Check Application tab for cookies

### API Testing
1. Ensure backend is running
2. Verify VITE_API_URL is correct
3. Check Network tab in DevTools
4. Look for CORS errors

### Common Issues
- **Port 5173/5174 in use:** Kill process or change port
- **API not responding:** Check backend is running
- **CORS error:** Verify backend CLIENT_URL
- **Can't login:** Check email/password format

## Deployment

### Vercel

1. Connect GitHub repository
2. Select `frontend` as root directory
3. Set Environment Variables:
   - `VITE_API_URL` = Backend URL
4. Deploy (automatic on push)

### Other Services

- Netlify
- Firebase Hosting
- GitHub Pages
- AWS S3 + CloudFront

## Production Checklist

- [ ] Update VITE_API_URL to production backend
- [ ] Build and test: `npm run build && npm run preview`
- [ ] Test all forms and flows
- [ ] Verify responsive design on mobile
- [ ] Check browser console for errors
- [ ] Test error handling
- [ ] Optimize images and assets

## Performance Tips

- Code splitting is enabled by default in Vite
- Images are lazy-loaded
- CSS is scoped to components
- Axios calls are cancellable
- React.lazy() for route-based code splitting

## License

ISC

## Support

For issues:
1. Check browser console for errors
2. Check DevTools Network tab
3. Verify environment variables
4. Ensure backend is running
5. Check backend logs for API errors

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
