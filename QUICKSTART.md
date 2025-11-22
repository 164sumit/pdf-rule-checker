# 🚀 Quick Start Guide

## Step 1: Get Your FREE Gemini API Key

1. Go to: **https://aistudio.google.com/app/apikey**
2. Sign in with your Google account
3. Click **"Create API Key"**
4. Copy the key (starts with `AIzaSy...`)

## Step 2: Configure Backend

1. Open the file: `backend/.env` (created for you)
2. Replace `your_gemini_api_key_here` with your actual API key
3. Save the file

Example:
```
GEMINI_API_KEY=AIzaSyABC123...your_actual_key
PORT=3001
```

## Step 3: Start Backend Server

```bash
cd backend
npm start
```

You should see:
```
🚀 PDF Rule Checker API running on http://localhost:3001
✅ Gemini API key configured
```

## Step 4: Start Frontend (New Terminal)

```bash
cd frontend
npm run dev
```

The app will open at: **http://localhost:5173**

## Step 5: Test It!

1. Upload any PDF file
2. Enter 3 rules (example rules are shown in placeholders)
3. Click "✨ Check Document"
4. View your results!

---

## Need Help?

- **Backend won't start?** Check your API key in `backend/.env`
- **No API key?** It's 100% FREE at https://aistudio.google.com/app/apikey
- **Frontend errors?** Make sure backend is running first

## Dependencies Already Installed ✅

Both `backend` and `frontend` have all npm packages installed and ready to go!
