# SkillSwap - Setup Guide

## Prerequisites
- Node.js (v18 or higher)
- MongoDB (local or Atlas)
- Firebase Project (for authentication)

## Quick Start

### 1. Firebase Setup

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project or select existing
3. Enable Authentication → Sign-in providers → Email/Password and Google
4. Go to Project Settings → Service Accounts → Generate New Private Key
5. Download the JSON file (for backend)
6. Go to Project Settings → General → Your apps → Web app
7. Copy the Firebase config (for frontend)

### 2. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env
```

Edit `backend/.env` with your credentials:
```env
PORT=5000
NODE_ENV=development

# MongoDB
MONGODB_URI=mongodb://localhost:27017/skillswap
# OR MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/skillswap

# JWT
JWT_SECRET=your-super-secret-jwt-key-min-32-characters-change-this
JWT_EXPIRATION=7d

# Firebase Admin SDK (from downloaded JSON)
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_CLIENT_EMAIL=firebase-adminsdk-xxxxx@your-project.iam.gserviceaccount.com
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nYourPrivateKeyHere\n-----END PRIVATE KEY-----\n"

# CORS
FRONTEND_URL=http://localhost:5173
```

**Note:** Make sure to replace `\n` in Firebase private key with actual newlines or use the exact format from the JSON file.

```bash
# Start backend server
npm run dev
```

Backend should now be running on http://localhost:5000

### 3. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Create .env file
cp .env.example .env
```

Edit `frontend/.env` with your Firebase config:
```env
# API
VITE_API_URL=http://localhost:5000/api

# Firebase Client Config (from Firebase console)
VITE_FIREBASE_API_KEY=AIzaSyXXXXXXXXXXXXX
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789012
VITE_FIREBASE_APP_ID=1:123456789012:web:abcdef123456
```

```bash
# Start frontend server
npm run dev
```

Frontend should now be running on http://localhost:5173

### 4. Test the Application

1. Open http://localhost:5173 in your browser
2. Click "Sign Up" to create a new account
3. Fill in your details and register
4. You should be redirected to the dashboard
5. Explore the features!

## Features

- ✅ **Authentication**: Firebase email/password and Google sign-in
- ✅ **User Profiles**: Skills, interests, bio
- ✅ **Projects**: Create and browse projects
- ✅ **Leaderboard**: View top contributors
- ✅ **Points System**: Earn points through collaborations
- ✅ **Responsive Design**: Works on mobile, tablet, and desktop

## Troubleshooting

### Backend not starting:
- Check MongoDB is running (`mongod` command)
- Verify .env file has correct MongoDB URI
- Check Firebase credentials are properly formatted

### Frontend not connecting to backend:
- Verify backend is running on port 5000
- Check VITE_API_URL in frontend .env matches backend URL
- Check browser console for CORS errors

### Firebase auth errors:
- Verify Firebase config is correct in frontend .env
- Make sure Email/Password and Google providers are enabled in Firebase Console
- Check Firebase quotas haven't been exceeded

### "Cannot read property of undefined" errors:
- Clear browser localStorage and try again
- Check all environment variables are set correctly

## Development Scripts

**Backend:**
- `npm run dev` - Start with nodemon (auto-restart)
- `npm start` - Start production server

**Frontend:**
- `npm run dev` - Start Vite dev server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## Production Deployment

### Backend:
- Deploy to Railway, Render, or Heroku
- Set environment variables in platform settings
- Use MongoDB Atlas for production database

### Frontend:
- Deploy to Vercel or Netlify
- Set build command: `npm run build`
- Set output directory: `dist`
- Add environment variables in platform settings

---

Built with ❤️ for campus collaboration
