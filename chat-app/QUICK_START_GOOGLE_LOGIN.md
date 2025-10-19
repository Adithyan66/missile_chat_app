# Quick Start: Google Login Setup ✅

## ⚡ Setup Checklist (5 minutes)

### 1. Get Google Client ID (2 minutes)
- [ ] Go to https://console.cloud.google.com/
- [ ] Create OAuth 2.0 Client ID
- [ ] Add authorized origin: `http://localhost:5173`
- [ ] Copy the Client ID

### 2. Configure Environment (30 seconds)
```bash
# In your project root
cp .env.template .env
# Edit .env and paste your Google Client ID
```

### 3. Configure Rocket.Chat (2 minutes)
- [ ] Login as admin to Rocket.Chat (http://localhost:3000)
- [ ] Go to: Administration → OAuth → Google
- [ ] Enable and configure with your Google credentials
- [ ] Save changes

### 4. Start the App (30 seconds)
```bash
npm run dev
```

### 5. Test (1 minute)
- [ ] Open http://localhost:5173
- [ ] Click "Continue with Google"
- [ ] Sign in with Google account
- [ ] Verify redirect to home page

## ✅ Implementation Status

| Component | Status | File |
|-----------|--------|------|
| Google OAuth Service | ✅ Complete | `src/services/rocketchat.js` |
| Redux Thunk | ✅ Complete | `src/store/authSlice.js` |
| Login Button | ✅ Complete | `src/components/button/Auth0Button.jsx` |
| App Provider | ✅ Complete | `src/App.jsx` |
| Documentation | ✅ Complete | This file + ENV_SETUP.md |
| Environment Template | ✅ Complete | `.env.template` |

## 🚨 Important Notes

### Rocket.Chat OAuth Endpoint
The implementation uses this OAuth flow:
```javascript
POST /api/v1/login
{
  serviceName: 'google',
  accessToken: '<google_access_token>',
  expiresIn: 3600
}
```

**If your Rocket.Chat uses a different OAuth endpoint**, you may need to modify:
- File: `src/services/rocketchat.js`
- Function: `googleOAuthLogin()`
- Line: ~400

Common alternatives:
```javascript
// Alternative 1: OAuth specific endpoint
POST /api/v1/oauth/google

// Alternative 2: Different payload structure
POST /api/v1/login
{
  oauth: {
    provider: 'google',
    token: '<access_token>'
  }
}
```

### Testing Without Rocket.Chat OAuth
If you haven't configured Rocket.Chat OAuth yet, you can test the frontend flow by:
1. Clicking the Google button
2. The popup will work and get the Google token
3. You'll see the token in console logs
4. The Rocket.Chat call will fail (expected) with a helpful error message

## 📚 Full Documentation
For detailed information, see: `GOOGLE_LOGIN_IMPLEMENTATION.md`

## 🆘 Quick Troubleshooting

| Error | Quick Fix |
|-------|-----------|
| "CLIENT_ID not found" | Add `VITE_GOOGLE_CLIENT_ID` to `.env` and restart |
| "Invalid redirect URI" | Add `http://localhost:5173` to Google Console |
| "Google OAuth login failed" | Configure Google OAuth in Rocket.Chat admin |
| "Network error" | Check if Rocket.Chat is running on port 3000 |

## 💻 Test Command

Run this to verify your setup:
```bash
# Check if environment variable is loaded
npm run dev
# Then open browser console and type:
console.log(import.meta.env.VITE_GOOGLE_CLIENT_ID)
# Should show your Client ID
```

## ✨ Features Implemented

- ✅ Google OAuth 2.0 integration
- ✅ One-click Google login
- ✅ Role-based navigation (admin/user)
- ✅ Persistent authentication (localStorage)
- ✅ Loading states and error handling
- ✅ Professional UI matching your theme
- ✅ Automatic token refresh handling
- ✅ Secure token storage

---

**Ready to test?** Just follow the 5-step checklist above! 🚀

