# GitHub Repository & Deployment Guide

## GitHub Setup

### 1. Initialize Git Repository

```bash
cd testexam
git init
git add .
git commit -m "Initial commit: Full-stack authentication app"
```

### 2. Create `.gitignore`

```bash
# Node modules
node_modules/
*/node_modules/

# Environment variables (DO NOT commit)
.env
.env.local
.env.*.local

# Dependencies
package-lock.json
npm-debug.log

# Build files
dist/
build/

# IDE
.vscode/
.idea/
*.swp
*.swo
*.swn

# OS
.DS_Store
.AppleDouble
.LSOverride
Thumbs.db
```

### 3. Create GitHub Repository

1. Go to [github.com](https://github.com)
2. Click "New repository"
3. Name it: `auth-app` or `full-stack-auth`
4. Description: "Full-stack authentication app with React, Node, Express, MongoDB"
5. Make it Public (for submission)
6. Click "Create repository"

### 4. Push to GitHub

```bash
cd testexam
git remote add origin https://github.com/YOUR_USERNAME/auth-app.git
git branch -M main
git push -u origin main
```

---

## Deployment Guide

### Backend Deployment (Render.com)

#### Step 1: Create Render Account
1. Go to [render.com](https://render.com)
2. Sign up with GitHub (recommended)
3. Authorize access

#### Step 2: Deploy Backend
1. Click "New +"
2. Select "Web Service"
3. Connect GitHub repository
4. Configure:
   - **Name:** `auth-app-backend` (or preferred name)
   - **Environment:** `Node`
   - **Build Command:** `npm install`
   - **Start Command:** `node server.js`

#### Step 3: Add Environment Variables
1. In "Environment" section, add:
   - `PORT` = `10000` (Render assigns port)
   - `MONGODB_URI` = Your MongoDB Atlas connection string
   - `SESSION_SECRET` = Generate random string (use: `openssl rand -hex 32`)
   - `NODE_ENV` = `production`
   - `CLIENT_URL` = Your Vercel frontend URL

#### Step 4: Deploy
1. Click "Create Web Service"
2. Wait for deployment (2-5 minutes)
3. Copy the backend URL (e.g., `https://auth-app-backend.onrender.com`)

---

### Frontend Deployment (Vercel.com)

#### Step 1: Create Vercel Account
1. Go to [vercel.com](https://vercel.com)
2. Sign up with GitHub (recommended)
3. Authorize access

#### Step 2: Import Project
1. Click "New Project"
2. Select your GitHub repository
3. Configure:
   - **Root Directory:** `frontend`
   - **Framework Preset:** `Vite`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`

#### Step 3: Add Environment Variables
1. In "Environment Variables" section, add:
   - `VITE_API_URL` = `https://auth-app-backend.onrender.com` (or your backend URL)

#### Step 4: Deploy
1. Click "Deploy"
2. Wait for deployment (2-5 minutes)
3. Copy the frontend URL (e.g., `https://auth-app.vercel.app`)

---

### Update Backend with Frontend URL

After deploying frontend:

1. Go back to Render dashboard
2. Select your backend service
3. Go to "Environment"
4. Update `CLIENT_URL` = Your Vercel URL
5. Save (auto-redeploys)

---

## MongoDB Atlas Setup

### Create Database
1. Go to [mongodb.com/cloud/atlas](https://mongodb.com/cloud/atlas)
2. Sign up (free tier available)
3. Create a cluster
4. Create a database user
5. Get connection string
6. Add to `.env` as `MONGODB_URI`

### Security
- Enable network access from Render/your server
- Use strong database password
- Never commit `.env` file

---

## Production Checklist

### Backend
- [ ] Set `NODE_ENV=production`
- [ ] Change `SESSION_SECRET` to random string
- [ ] Enable HTTPS in cookies
- [ ] Update `CLIENT_URL` to production frontend
- [ ] Test all API endpoints
- [ ] Set up MongoDB backups
- [ ] Monitor error logs
- [ ] Set up rate limiting (optional)

### Frontend
- [ ] Update `VITE_API_URL` to production backend
- [ ] Test all forms and flows
- [ ] Verify responsive design on mobile
- [ ] Test error handling
- [ ] Optimize images and assets
- [ ] Check browser console for errors

### Database
- [ ] Verify MongoDB Atlas network access
- [ ] Enable backups
- [ ] Test data recovery
- [ ] Monitor connection issues

---

## Updating After Deployment

### Backend Changes
```bash
cd testexam/backend
git add .
git commit -m "Update: description of changes"
git push
# Render auto-deploys on push
```

### Frontend Changes
```bash
cd testexam/frontend
git add .
git commit -m "Update: description of changes"
git push
# Vercel auto-deploys on push
```

---

## Monitoring & Debugging

### Render Backend Logs
1. Go to Render dashboard
2. Select your service
3. Click "Logs" tab
4. View real-time logs

### Vercel Frontend Logs
1. Go to Vercel dashboard
2. Select your project
3. Click "Deployments"
4. Select a deployment
5. View build and runtime logs

### Browser DevTools
- **Console:** Check for JavaScript errors
- **Network:** Verify API calls
- **Application:** Check cookies and session

---

## Troubleshooting Deployment

### Backend won't start
- Check environment variables are set
- Verify MongoDB URI is correct
- Check build logs for errors
- Ensure port is not hardcoded (use `process.env.PORT`)

### Frontend shows blank page
- Check network tab for 404 errors
- Verify API URL is correct
- Check console for JavaScript errors
- Clear cache and reload

### CORS errors
- Ensure backend `CLIENT_URL` matches frontend URL
- Verify credentials mode in Axios
- Check backend CORS configuration

### MongoDB connection fails
- Check network access in MongoDB Atlas
- Verify connection string
- Ensure IP whitelist includes server IPs
- Test connection locally first

---

## Testing Production Environment

### Test Links
- Frontend: `https://your-app.vercel.app`
- Backend: `https://your-backend.onrender.com/api/health`

### Test Flows
1. Register new account
2. Login with credentials
3. View dashboard
4. Logout and verify session cleared
5. Try accessing dashboard without login
6. Test error handling with invalid inputs

---

## Additional Resources

- [Render Documentation](https://render.com/docs)
- [Vercel Documentation](https://vercel.com/docs)
- [MongoDB Atlas Guide](https://docs.atlas.mongodb.com)
- [Express.js Guide](https://expressjs.com)
- [React Documentation](https://react.dev)

---

## Repository Structure for Submission

```
auth-app/
├── backend/                    # Express.js API
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   ├── .env.example           # Template for .env
│   ├── server.js
│   ├── package.json
│   └── README.md
│
├── frontend/                   # React/Vite App
│   ├── src/
│   │   ├── Components/
│   │   ├── services/
│   │   └── App.jsx
│   ├── .env.example           # Template for .env
│   ├── package.json
│   └── README.md
│
├── .gitignore                 # Git ignore rules
├── README.md                  # Main documentation
├── QUICK_START.md            # Getting started guide
└── IMPLEMENTATION_SUMMARY.md  # Features implemented
```

---

## Submission Information

Include in your submission:

1. **GitHub Repository URL**
   - Must be public
   - Include all source code
   - Clean commit history

2. **Hosted URLs**
   - Frontend URL (Vercel)
   - Backend URL (Render)
   - Both should be working and accessible

3. **Documentation**
   - README.md with setup instructions
   - Features list
   - Technology stack
   - How to run locally

4. **Required Files**
   - `.env.example` in both folders (show template, not actual secrets)
   - package.json with all dependencies
   - All source code files

---

## Security Notes

⚠️ **NEVER commit:**
- `.env` files with actual credentials
- Passwords or API keys
- Database credentials
- Private keys

✅ **DO commit:**
- `.env.example` with template variables
- Source code
- Configuration files (without secrets)
- Documentation

---

**Ready for submission!** 🎉

Your application is production-ready and follows industry best practices.
