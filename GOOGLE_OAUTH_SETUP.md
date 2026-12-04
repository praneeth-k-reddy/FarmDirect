# Google OAuth Setup — FarmDirect

Follow these steps to get your Google Client ID and activate Google Sign-In.

---

## Step 1 — Create a Google Cloud Project

1. Go to: https://console.cloud.google.com/
2. Click "Select a project" → "New Project"
3. Name it: `FarmDirect`
4. Click "Create"

---

## Step 2 — Enable Google OAuth

1. In the left menu → "APIs & Services" → "OAuth consent screen"
2. Choose **External** → Click "Create"
3. Fill in:
   - App name: `FarmDirect`
   - User support email: `sanepraneethkumarreddy@gmail.com`
   - Developer contact: `sanepraneethkumarreddy@gmail.com`
4. Click "Save and Continue" through all steps
5. Click "Back to Dashboard"

---

## Step 3 — Create OAuth Credentials

1. Left menu → "APIs & Services" → "Credentials"
2. Click "+ Create Credentials" → "OAuth client ID"
3. Application type: **Web application**
4. Name: `FarmDirect Web`
5. Under "Authorized JavaScript origins" add:
   - `http://localhost:5173`
6. Under "Authorized redirect URIs" add:
   - `http://localhost:5173`
7. Click "Create"
8. **Copy your Client ID** (looks like: `1234567890-abc123.apps.googleusercontent.com`)

---

## Step 4 — Add to Environment Files

### server/.env
```
GOOGLE_CLIENT_ID=YOUR_CLIENT_ID_HERE
```

### client/.env
```
VITE_GOOGLE_CLIENT_ID=YOUR_CLIENT_ID_HERE
```

---

## Step 5 — Restart Servers

```bash
# Terminal 1 (server)
cd server
npm start

# Terminal 2 (client)
cd client
npm run dev
```

---

## Done!

The "Sign in with Google" button on the Login and Register pages will now work.

- Existing users who sign in with Google will be matched by email
- New users will be created automatically with the selected role
- Google users are automatically verified (no email verification needed)
