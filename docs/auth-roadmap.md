# Auth Experience Roadmap

This document captures the planned enhancements for the authenticated dashboard, social login support, and ongoing quality/security improvements.

---

## 1. Dashboard UI & Profile Experience

### 1.1 Session-Driven Greeting & Identity
- Read the live user session via `useSession()` (client) or a server component helper.
- Display a “Welcome back, {name}” hero card with:
  - User’s name and a fallback if absent.
  - Email + verification status badge.
  - “Last signed in” timestamp derived from session metadata.
- Add skeleton placeholders while the session hydrates to avoid flicker.

### 1.2 Profile Overview Card
- Transform the top card into a “Profile Overview” block:
  - Avatar (initials fallback) and quick action buttons (edit profile, manage sessions, sign out).
  - Basic stats (total logins, last password change, linked providers).
- Ensure responsive layout for narrow screens.

### 1.3 Sidebar Enhancement
- Replace the placeholder user data with real session details.
- Show online/away indicator based on session recency.
- Add contextual links (Profile, Security, Sessions) and mobile drawer behaviour.

### 1.4 Active Sessions & Devices
- New card listing current and historical sessions:
  - Device/agent, masked IP, region, created & last used timestamps.
  - Actions: “Sign out this session” and “Sign out others”.
- Implement helpers around `auth.api.listSessions` and `auth.api.revokeOtherSessions`.

### 1.5 Profile Editing UX (Phase 1)
- Add an “Edit profile” modal or `/settings/profile` route for name/avatar updates.
- Wire optimistic UI & toast feedback; use mock API until server mutation is ready.

### 1.6 Soft Delete / Deactivation UX (Phase 1)
- Provide a “Deactivate account” section with confirmation dialog.
- Stub handler (toast only) until soft delete API exists; document backend requirements.

### 1.7 Accessibility & Theming
- Audit new components for ARIA support and keyboard accessibility.
- Ensure dark mode compatibility using existing theme tokens.
- (Optional) Document states in Storybook/MDX.

---

## 2. Social Provider Enablement (Google & Apple)

### 2.1 Provider Credentials & Config
- Register Google OAuth client + Apple Sign-In credentials.
- Store secrets securely; update `.env` and production secret manager.
- Declare `socialProviders.google` and `socialProviders.apple` in `auth.ts` with redirect URLs.

### 2.2 UI Wiring
- Activate Google/Apple buttons in login & signup forms:
  - Show loading state while `signIn.social` executes.
  - Handle interruptions (popup blocked, user cancels).
- Update success path to redirect to `/` and show provider-specific toast.

### 2.3 Callback Handling & Storage
- Verify `/api/auth/[...all]` processes OAuth callbacks.
- Confirm account entry is created in `accounts` table with provider metadata.
- Expose provider badge/status in profile overview.

### 2.4 QA & Documentation
- Test flows: new user via Google, returning user linking provider, logout/login cycles.
- Extend `AUTH_IMPLEMENTATION.md` with provider setup instructions & troubleshooting.
- Note Apple-specific sandbox/testing steps.

---

## 3. Quality, Security & Documentation Improvements

### 3.1 Automated Testing
- Add Vitest/React Testing Library checks for dashboard session rendering and route gating.
- Add Playwright smoke tests covering email login and (once enabled) Google login via mock harness.

### 3.2 Error Handling & Telemetry
- Standardize toast/error patterns across auth forms.
- Capture Better Auth failure messages with actionable text (duplicate email, invalid password, etc.).
- Instrument login success/failure, session revocation for analytics observability.

### 3.3 Security Hardening
- Ensure cookies are `Secure` + `SameSite` appropriately in production.
- Evaluate CSRF and rate-limiting needs (`auth.rateLimit` plugin or middleware).
- Consider MFA or device trust improvements after the basics ship.

### 3.4 Documentation Refresh
- Update `AUTH_IMPLEMENTATION.md` with dashboard architecture, session cards, and social provider details.
- Extend `TESTING_GUIDE.md` to cover new flows (session list checks, social login, profile edits).

### 3.5 Backend Follow-Up (Future)
- Implement real profile mutation API (`auth.api.updateUser` or custom route).
- Build soft delete on the backend (inactive flag, session revocation, data anonymization).
- Explore per-session MFA prompts once foundational flows stabilize.

---

## Suggested Order of Execution
1. Dashboard session greeting & profile overview.
2. Session list + sidebar integration.
3. Google social login (then Apple).
4. Profile edit & deactivate UX scaffolding.
5. Automated testing + security/documentation pass.

This roadmap should be revisited after each milestone to capture lessons learned and reprioritize as needed.
