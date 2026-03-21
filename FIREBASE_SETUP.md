# Firebase Configuration Guide for SkillSwap

Your Firebase Project ID: **skillswap-9cff9**

## Step 1: Get Firebase Service Account Credentials (Backend)

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project: **skillswap-9cff9**
3. Click the **gear icon** ⚙️ → **Project settings**
4. Go to **Service accounts** tab
5. Click **"Generate new private key"** button
6. Click **"Generate key"** in the confirmation dialog
7. A JSON file will be downloaded (e.g., `skillswap-9cff9-firebase-adminsdk-xxxxx.json`)

## Step 2: Configure Backend .env File

1. Open or create `backend/.env` file
2. Copy the contents below and fill in the values from your downloaded JSON file:

```env
PORT=5000
NODE_ENV=development

# MongoDB
MONGODB_URI=mongodb://localhost:27017/skillswap

# JWT
JWT_SECRET=skillswap-super-secret-jwt-key-change-this-in-production-32chars
JWT_EXPIRATION=7d

# Firebase Admin SDK
# Open the downloaded JSON file and copy these values:
FIREBASE_PROJECT_ID=skillswap-9cff9
FIREBASE_CLIENT_EMAIL=<copy "client_email" from JSON file>
FIREBASE_PRIVATE_KEY="<copy entire "private_key" value from JSON file, including -----BEGIN/END PRIVATE KEY----->"

# CORS
FRONTEND_URL=http://localhost:5173
```

**IMPORTANT for FIREBASE_PRIVATE_KEY:**
- Copy the ENTIRE private_key value from the JSON file
- Keep the quotes around it
- Make sure the `\n` characters are preserved
- It should look like: `"-----BEGIN PRIVATE KEY-----\nMIIEvQIBA...\n-----END PRIVATE KEY-----\n"`

## Step 3: Get Firebase Web App Config (Frontend)

1. In Firebase Console → Project settings → General tab
2. Scroll down to **"Your apps"** section
3. If you don't have a web app, click the web icon `</>` to add one
4. Copy the `firebaseConfig` object

## Step 4: Configure Frontend .env File

1. Open or create `frontend/.env` file
2. Use the values from your Firebase web config:

```env
# API
VITE_API_URL=http://localhost:5000/api

# Firebase Client Config
VITE_FIREBASE_API_KEY=<from firebaseConfig.apiKey>
VITE_FIREBASE_AUTH_DOMAIN=skillswap-9cff9.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=skillswap-9cff9
VITE_FIREBASE_STORAGE_BUCKET=skillswap-9cff9.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=<from firebaseConfig.messagingSenderId>
VITE_FIREBASE_APP_ID=<from firebaseConfig.appId>
```

## Step 5: Enable Authentication

1. In Firebase Console → **Authentication**
2. Click **"Get Started"**
3. Enable **Email/Password** sign-in method
4. (Optional) Enable **Google** sign-in method

## Step 6: Restart Your Servers

After configuring the .env files:

```bash
# Backend
cd backend
npm run dev

# Frontend (in another terminal)
cd frontend
npm run dev
```

---

## Example: What the JSON File Looks Like

Your downloaded `skillswap-9cff9-firebase-adminsdk-xxxxx.json` will look like:

```json
{
  "type": "service_account",
  "project_id": "skillswap-9cff9",
  "private_key_id": "abc123...",
  "private_key": "-----BEGIN PRIVATE KEY-----\nMIIEvQIBADANBgkqhkiG9w0BA...\n-----END PRIVATE KEY-----\n",
  "client_email": "firebase-adminsdk-xxxxx@skillswap-9cff9.iam.gserviceaccount.com",
  "client_id": "123456789",
  ...
}
```

Copy:
- `project_id` → `FIREBASE_PROJECT_ID`
- `client_email` → `FIREBASE_CLIENT_EMAIL`
- `private_key` (entire value with quotes) → `FIREBASE_PRIVATE_KEY`

---

## Troubleshooting

**Error: "Cannot read properties of undefined (reading 'replace')"**
- This means `FIREBASE_PRIVATE_KEY` is not set in your .env file
- Make sure you created the `.env` file in the `backend/` directory
- Check that the private key is wrapped in quotes

**Server still crashing?**
- Verify the .env file is in the correct location: `backend/.env`
- Check that there are no extra spaces in the .env file
- Make sure MongoDB is running

**Need help?**
Let me know which step you're stuck on!
