# Quick Start Testing Guide

## 1. Launch Services
```bash
# Start Postgres (if not already running)
docker compose up -d postgres

# Start Next.js dev server (port 3000)
npm run dev
```

## 2. Email Signup Flow
1. Visit `http://localhost:3000/signup`
2. Fill in:
   - Name: `Test User`
   - Email: `test@example.com`
   - Password: `password123`
3. Submit ? expect redirect to `/`
4. Dashboard loads with sidebar using the new session

## 3. Logout / Login Regression
1. Use the profile menu ? **Sign Out**
2. Confirm redirect to `/login`
3. Log in with the same credentials ? back to `/`

## 4. Route Protection
- While unauthenticated, browsing to `/` should redirect to `/login`
- After signing in, `/signup` and `/login` should bounce back to `/`

## 5. Database Verification
```bash
# List users in Postgres
npx tsx scripts/list-users.ts

# Create a throwaway account via CLI
npx tsx scripts/manual-signup.ts
```
(Requires `DATABASE_URL` pointing at the running Postgres instance.)

## 6. Prisma Utilities
```bash
# Regenerate Prisma client
npx prisma generate

# Push Prisma schema changes (destructive!)
npx prisma db push --accept-data-loss
```

## Expected Results
- ? Signup/login complete without errors
- ? Dashboard renders real user data after login
- ? Middleware correctly redirects based on session state
- ? CLI scripts show the new user records in Postgres

Happy testing!
