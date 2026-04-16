# Firebase Auth — Full-Stack Mobile App Starter

A full-stack starter that wires together a **React** frontend, a **NestJS** backend, and **Firebase Authentication** (phone/OTP). The React app is built with **Capacitor** so it compiles to native **Android** and **iOS** apps from a single codebase.

---

## Project Structure

```
firebase-auth/
├── frontend/          # React + Vite + Capacitor (web & mobile)
└── backend/           # NestJS REST API + Prisma + PostgreSQL
```

---

## Tech Stack

### Frontend (`/frontend`)

| Layer | Technology |
|---|---|
| Framework | React 19 + TypeScript |
| Build tool | Vite 8 |
| Mobile | Capacitor (Android & iOS) |
| Routing | React Router v7 |
| State | Redux Toolkit + TanStack Query |
| Forms | React Hook Form + Zod |
| UI | shadcn/ui + Tailwind CSS v4 |
| Auth | Firebase Client SDK v12 |
| HTTP | Axios |

### Backend (`/backend`)

| Layer | Technology |
|---|---|
| Framework | NestJS 11 + TypeScript |
| Auth | Firebase Admin SDK (token verification) |
| ORM | Prisma 7 |
| Database | PostgreSQL |
| Validation | Zod + nestjs-zod |
| API docs | Swagger / OpenAPI |
| Security | Helmet, rate limiting, throttling |

---

## Authentication Flow

```
Mobile/Web App
     │
     │  1. User enters phone number
     ▼
Firebase Auth (Client SDK)
     │
     │  2. Firebase sends OTP SMS
     ▼
User enters OTP → Firebase returns ID Token
     │
     │  3. Frontend sends ID Token to backend
     ▼
NestJS Backend — POST /auth/verify-token
     │
     │  4. FirebaseAuthGuard verifies token via Admin SDK
     │  5. User record is upserted in PostgreSQL (via Prisma)
     ▼
Backend returns user profile + isNewUser flag
```

---

## API Endpoints

All protected endpoints require a `Bearer <firebase-id-token>` header.

### Auth

| Method | Path | Description |
|---|---|---|
| `POST` | `/auth/verify-token` | Verify Firebase ID token, upsert user in DB |
| `POST` | `/auth/logout` | Revoke all Firebase refresh tokens |

### User

| Method | Path | Description |
|---|---|---|
| `GET` | `/user/profile` | Get authenticated user profile |
| `PATCH` | `/user/profile` | Update display name / email / avatar |

Interactive API docs are available at `http://localhost:4000/api` when the backend is running.

---

## Database Schema

```prisma
model User {
  id          String   @id @default(cuid())
  uid         String   @unique        // Firebase UID
  phoneNumber String   @unique
  displayName String?
  email       String?
  avatarUrl   String?
  role        Role     @default(USER) // USER | ADMIN
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
}
```

---

## Getting Started

### Prerequisites

- Node.js 20+
- pnpm 9+
- PostgreSQL database
- Firebase project with **Phone Authentication** enabled
- Android Studio (for Android builds) / Xcode (for iOS builds)

---

### 1. Clone the repo

```bash
git clone <repo-url>
cd firebase-auth
```

### 2. Backend setup

```bash
cd backend

# Install dependencies
pnpm install

# Copy and fill in environment variables
cp .env.example .env
```

Edit `backend/.env`:

```env
FIREBASE_SERVICE_ACCOUNT_PATH=./firebase-service-account.json
PORT=4000
NODE_ENV=development
DATABASE_URL="postgresql://user:password@localhost:5432/dbname"
```

Download your Firebase service account key from:
**Firebase Console → Project Settings → Service Accounts → Generate New Private Key**
and save it as `backend/firebase-service-account.json`.

Run database migrations and start the server:

```bash
pnpm db:migrate       # run Prisma migrations
pnpm start:dev        # start NestJS in watch mode
```

Backend is now running at `http://localhost:4000`.

---

### 3. Frontend setup

```bash
cd frontend

# Install dependencies
pnpm install

# Copy and fill in environment variables
cp .env.example .env
```

Edit `frontend/.env`:

```env
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=

VITE_API_BASE_URL=http://localhost:4000
```

Get the Firebase config values from:
**Firebase Console → Project Settings → General → Your apps → Web app**

Start the dev server:

```bash
pnpm dev    # runs on http://localhost:3000
```

---

## Building for Mobile (Capacitor)

### Initial Capacitor setup (first time only)

```bash
cd frontend
pnpm build                        # build the web app first

npx cap add android               # add Android platform
npx cap add ios                   # add iOS platform
```

### Android

```bash
pnpm build && npx cap sync android
npx cap open android              # opens Android Studio
```

Build and run the app from Android Studio, or use:

```bash
npx cap run android
```

### iOS

```bash
pnpm build && npx cap sync ios
npx cap open ios                  # opens Xcode
```

Build and run the app from Xcode, or use:

```bash
npx cap run ios
```

> **Note:** iOS builds require a Mac with Xcode installed.

### Sync after web changes

Whenever you change the web code, rebuild and sync before running on device:

```bash
pnpm build && npx cap sync
```

---

## Development Scripts

### Backend

| Command | Description |
|---|---|
| `pnpm start:dev` | Start NestJS in watch mode |
| `pnpm build` | Compile TypeScript |
| `pnpm test` | Run unit tests |
| `pnpm test:e2e` | Run end-to-end tests |
| `pnpm db:migrate` | Run Prisma migrations |
| `pnpm db:studio` | Open Prisma Studio |
| `pnpm db:seed` | Seed the database |

### Frontend

| Command | Description |
|---|---|
| `pnpm dev` | Start Vite dev server on port 3000 |
| `pnpm build` | Build for production |
| `pnpm preview` | Preview production build |
| `pnpm lint` | Lint the codebase |

---

## Environment Variables Reference

### Backend (`backend/.env`)

| Variable | Description |
|---|---|
| `FIREBASE_SERVICE_ACCOUNT_PATH` | Path to Firebase Admin SDK service account JSON |
| `PORT` | HTTP server port (default: `4000`) |
| `NODE_ENV` | `development` or `production` |
| `DATABASE_URL` | PostgreSQL connection string |

### Frontend (`frontend/.env`)

| Variable | Description |
|---|---|
| `VITE_FIREBASE_API_KEY` | Firebase web app API key |
| `VITE_FIREBASE_AUTH_DOMAIN` | Firebase auth domain |
| `VITE_FIREBASE_PROJECT_ID` | Firebase project ID |
| `VITE_FIREBASE_STORAGE_BUCKET` | Firebase storage bucket |
| `VITE_FIREBASE_MESSAGING_SENDER_ID` | Firebase messaging sender ID |
| `VITE_FIREBASE_APP_ID` | Firebase web app ID |
| `VITE_API_BASE_URL` | Base URL of the NestJS backend |

---

## Firebase Setup Checklist

- [ ] Create a Firebase project at [console.firebase.google.com](https://console.firebase.google.com)
- [ ] Enable **Phone** as a sign-in provider under Authentication → Sign-in method
- [ ] Register a **Web app** and copy the config to `frontend/.env`
- [ ] Generate a **Service Account** private key and save it as `backend/firebase-service-account.json`
- [ ] Add your app's SHA-1 / SHA-256 fingerprints for Android builds (Project Settings → Your apps → Android app)
