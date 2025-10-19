# Environment Variables Setup

This file explains how to set up the required environment variables for the application.

## Required Environment Variables

Create a `.env` file in the root directory with the following variables:

```env
# Google OAuth Configuration
VITE_GOOGLE_CLIENT_ID=your-google-client-id-here.apps.googleusercontent.com

# Rocket.Chat Server Configuration
VITE_ROCKETCHAT_URL=http://localhost:3000
```

## Getting a Google Client ID

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Enable the **Google+ API** or **People API**
4. Navigate to **Credentials** and create an **OAuth 2.0 Client ID**
5. Configure the OAuth consent screen if prompted
6. Add authorized JavaScript origins:
   - `http://localhost:5173` (for Vite dev server)
   - `http://localhost:5174` (if using different port)
7. Add authorized redirect URIs:
   - `http://localhost:5173`
8. Copy the **Client ID** and paste it in your `.env` file

## Configuring Rocket.Chat for Google OAuth

Your Rocket.Chat server needs to be configured to accept Google OAuth:

1. Login to your Rocket.Chat server as an **admin**
2. Go to **Administration** > **Workspace** > **Settings** > **OAuth**
3. Find and enable **Google OAuth**
4. Configure it with:
   - Google Client ID
   - Google Client Secret
   - Callback URL: `http://localhost:3000/_oauth/google`
5. Save the settings

## Important Notes

- **Never commit** the `.env` file to version control
- The `.env` file should be listed in `.gitignore`
- Make sure your Rocket.Chat server is running on the configured URL
- The Google OAuth credentials must match between your React app and Rocket.Chat server

## Example .env File

```env
VITE_GOOGLE_CLIENT_ID=123456789-abcdefghijklmnop.apps.googleusercontent.com
VITE_ROCKETCHAT_URL=http://localhost:3000
```

## Troubleshooting

### "Google OAuth login failed" error
- Verify that Google OAuth is properly configured in Rocket.Chat
- Check that your Google Client ID is correct
- Ensure the redirect URIs are properly configured in Google Cloud Console

### "Invalid credentials" error
- Make sure your `.env` file is in the root directory
- Restart the Vite dev server after creating/modifying the `.env` file
- Verify that the environment variables are being loaded (check browser console)

### CORS errors
- Ensure your Rocket.Chat server allows requests from your frontend origin
- Check Rocket.Chat CORS settings in Admin panel

