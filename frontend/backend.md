# Backend API Contract

> This document defines the backend API that the frontend assumes exists.
> The backend is a **separate service** (Node/Nest/Express — your choice) that uses the **Firebase Admin SDK** to verify ID tokens issued by Firebase Auth on the client.

---

## Architecture Overview

```
┌──────────────┐      Firebase Auth       ┌──────────────────┐
│   Frontend   │ ───── (Phone OTP) ──────▶│  Firebase Servers │
│  (React+Vite)│                          └────────┬─────────┘
│              │                                   │
│  Gets ID     │                                   │ Issues ID Token
│  Token from  │◀──────────────────────────────────┘
│  Firebase SDK│
│              │
│  Sends ID    │       Authorization: Bearer <idToken>
│  Token to    │ ────────────────────────────▶ ┌──────────────────┐
│  Our Backend │                               │  Custom Backend  │
└──────────────┘                               │  (Express/Nest)  │
                                               │                  │
                                               │  Verifies token  │
                                               │  via Firebase     │
                                               │  Admin SDK        │
                                               │                  │
                                               │  Returns user    │
                                               │  profile / data  │
                                               └──────────────────┘
```

---

## Auth Flow (Step by Step)

1. **User enters phone number** on the frontend.
2. **Firebase Client SDK** (`signInWithPhoneNumber`) sends an SMS OTP via Firebase.
3. **User enters OTP** → Firebase Client SDK verifies it and returns a `UserCredential`.
4. **Frontend extracts the ID Token** via `user.getIdToken()`.
5. **Frontend sends the ID Token** to our custom backend in the `Authorization` header.
6. **Backend verifies the token** using `admin.auth().verifyIdToken(idToken)`.
7. **Backend responds** with user profile, roles, or any app-specific data.

---

## Environment Variables (Backend)

```env
# Firebase Admin SDK — download the service account JSON from:
# Firebase Console → Project Settings → Service Accounts → Generate New Private Key
FIREBASE_SERVICE_ACCOUNT_PATH=./firebase-service-account.json

# Server
PORT=4000
NODE_ENV=development

# Database (if applicable)
DATABASE_URL=
```

---

## API Routes

### `POST /api/auth/verify-token`

**Purpose:** Verify the Firebase ID token sent from the frontend after successful OTP login. This is the **primary auth endpoint**.

**Headers:**
```
Authorization: Bearer <firebase_id_token>
```

**Request Body:** _None required_ — the token is in the header.

**Logic:**
1. Extract the `Bearer` token from the `Authorization` header.
2. Call `admin.auth().verifyIdToken(idToken)` to verify and decode the token.
3. Extract `uid`, `phone_number` from the decoded token.
4. Check if the user exists in your database:
   - **If YES** → Return the existing user profile.
   - **If NO** → Create a new user record in the database (auto-registration).
5. Generate a session or app-specific JWT if needed (optional, can just rely on Firebase tokens).
6. Return the user profile to the frontend.

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "uid": "firebase-uid-here",
    "phoneNumber": "+919876543210",
    "displayName": "Sahil",
    "role": "user",
    "createdAt": "2026-04-15T09:00:00.000Z",
    "isNewUser": false
  }
}
```

**Error Response (401):**
```json
{
  "success": false,
  "error": "INVALID_TOKEN",
  "message": "The provided authentication token is invalid or expired."
}
```

---

### `GET /api/user/profile`

**Purpose:** Fetch the authenticated user's full profile.

**Headers:**
```
Authorization: Bearer <firebase_id_token>
```

**Logic:**
1. Run the auth middleware to verify the token.
2. Use the decoded `uid` to fetch the user's profile from the database.
3. Return the profile data.

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "uid": "firebase-uid-here",
    "phoneNumber": "+919876543210",
    "displayName": "Sahil",
    "email": null,
    "avatarUrl": null,
    "role": "user",
    "createdAt": "2026-04-15T09:00:00.000Z",
    "updatedAt": "2026-04-15T09:00:00.000Z"
  }
}
```

---

### `PATCH /api/user/profile`

**Purpose:** Update the authenticated user's profile details.

**Headers:**
```
Authorization: Bearer <firebase_id_token>
```

**Request Body:**
```json
{
  "displayName": "Sahil Chandel",
  "email": "sahil@example.com",
  "avatarUrl": "https://..."
}
```

**Logic:**
1. Run the auth middleware to verify the token.
2. Validate the request body (only allow whitelisted fields).
3. Update the user record in the database.
4. Return the updated profile.

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "uid": "firebase-uid-here",
    "displayName": "Sahil Chandel",
    "email": "sahil@example.com",
    "updatedAt": "2026-04-15T10:00:00.000Z"
  }
}
```

---

### `POST /api/auth/logout`

**Purpose:** Server-side cleanup on logout (optional — revoke refresh tokens).

**Headers:**
```
Authorization: Bearer <firebase_id_token>
```

**Logic:**
1. Verify the token.
2. Call `admin.auth().revokeRefreshTokens(uid)` to invalidate all sessions for this user.
3. Return success.

**Success Response (200):**
```json
{
  "success": true,
  "message": "Successfully logged out."
}
```

---

## Middleware

### `authMiddleware`

**Applied to:** All `/api/user/*` routes and any protected route.

**Logic:**
1. Check if `Authorization` header exists and starts with `Bearer `.
2. Extract the token.
3. Call `admin.auth().verifyIdToken(token)`.
4. If valid → attach the decoded user info to `req.user` and call `next()`.
5. If invalid/expired → return `401 Unauthorized`.

---

## Standard Error Response Format

All errors follow this consistent shape:

```json
{
  "success": false,
  "error": "ERROR_CODE",
  "message": "Human-readable description of what went wrong."
}
```

**Common Error Codes:**
| Code | HTTP Status | Description |
|------|-------------|-------------|
| `INVALID_TOKEN` | 401 | Token is malformed, expired, or revoked |
| `TOKEN_MISSING` | 401 | No Authorization header provided |
| `USER_NOT_FOUND` | 404 | No user record in the database for this UID |
| `VALIDATION_ERROR` | 400 | Request body failed validation |
| `INTERNAL_ERROR` | 500 | Unexpected server error |

---

## Summary for Frontend Integration

The frontend needs to:
1. Use **Firebase Client SDK** for phone OTP (no custom backend call for OTP).
2. After successful OTP → call `user.getIdToken()` to get the Firebase ID Token.
3. Send that token as `Authorization: Bearer <token>` to `POST /api/auth/verify-token`.
4. Store the user profile from the response in Redux.
5. For all subsequent API calls → attach the Firebase ID Token via the Axios interceptor.
6. On logout → call `POST /api/auth/logout` then `firebase.auth().signOut()`.

> **Key insight:** Firebase handles the entire OTP flow. Our backend never sees the phone number or OTP directly — it only verifies the resulting ID token.
