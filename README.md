# Feelix Frontend Validation – React SPA (Vite + TypeScript)

React-only (SPA) implementation of authentication flows + a production-minded API client.
No SSR frameworks used (no Next.js/Remix). React Router is used for routing.

## Implemented Requirements (React-only Follow-up)

### 1) React-only requirement
- Vite + React + TypeScript
- React Router for routing

### 2) Required pages
- `/login`
- `/verify?token=...`
- `/forgot-password`
- `/reset-password?token=...`
- (Optional demo) `/dashboard` for analytics

### 3) API layer & defensive handling
The API client:
- Reads base URL from environment (`VITE_API_URL`)
- Handles:
  - **timeouts** via `AbortController`
  - **network errors** (offline/DNS/CORS)
  - **non-2xx errors** with safe error parsing
- Does **not assume response shape**:
  - safe JSON parsing + fallbacks
  - message extraction from common shapes (`message`, `error`, `error.message`)

### 4) State handling (no happy-path only)
Each page includes clear states:
- loading (request in-flight)
- error (user-friendly messaging)
- empty/invalid (e.g., missing token in URL)

### 5) Security handling
See: **Token Safety in Production (Practical)** below.

### 6) Git workflow
- Feature branch: `feature/production-safe-frontend`
- PR opened to `main`
- Clear, incremental commits


---

## Run locally

```bash
npm install
cp .env.example .env.local
npm run dev
---------------------------------------------------------
Why Vite env vars are prefixed

Only variables prefixed with VITE_ are exposed to the browser bundle. Anything exposed can be read by end users from the built JS.

What must never be stored in frontend env files

Frontend env values are public. Never store:

DB credentials

private API keys/secrets

JWT signing keys

service account credentials

any privileged tokens

Flow behavior (high level)
/verify?token=...

Reads token from URL query param

Auto-submits verification on page load (POST /auth/verify)

Shows loading → success/error message

On success: redirects to /login

On error: shows retry/resend action

/forgot-password

Submits email (POST /auth/password-reset-request)

Shows: “Please check your email to reset your password.”

Handles API/network errors gracefully

/reset-password?token=...

Reads token from URL

Form: new password + confirm

Frontend validation for password match

Submits (POST /auth/password-reset-confirm)

On success: redirects to /login

Token Safety in Production (Practical)
Storage choice

Avoid localStorage for auth tokens because XSS can steal them instantly.

Prefer HttpOnly + Secure cookies for refresh/session tokens (JS cannot read them).

Keep short-lived access tokens in memory (or rely on cookie-based sessions).

Verification/reset tokens in URL

Treat query tokens as sensitive:

read once, send immediately to backend

do not persist in storage

never log tokens

remove from URL after reading using history.replaceState (prevents leaking via browser history/screenshots/sharing)

Refresh

Refresh token (HttpOnly cookie) rotates on backend.

Access token is short-lived; refresh happens silently using the cookie.

On refresh failure: force re-auth and clear app state.

Logout

Call backend logout/revoke endpoint to invalidate refresh token.

Server clears auth cookies.

Client clears in-memory state/cache and redirects to /login.

XSS mitigation

Strict CSP, avoid dangerouslySetInnerHTML, sanitize user HTML, dependency auditing.

Never send tokens to analytics; avoid putting tokens in URLs except one-time verify/reset links.

Written Questions (Required)
1) How do these flows behave differently in Development / Staging / Production?

Development

local or mocked APIs, verbose errors, easier debugging

relaxed local CORS setups, faster iteration

Staging

production-like config and integrations (or sandbox equivalents)

used to validate env vars, routing, cookies/CORS behavior, and release readiness

Production

HTTPS only, Secure/HttpOnly cookies, strict CSP

errors are redacted (no stack traces to users)

monitoring/observability enabled (without leaking tokens/PII)

stricter rate limits and security headers that may affect auth flows

2) What frontend mistakes commonly break CI/CD pipelines?

missing env vars at build/runtime (VITE_API_URL undefined)

TypeScript/lint failures not caught locally

non-deterministic dependencies (missing lockfile / floating versions)

hardcoded URLs or environment assumptions

importing Node-only modules into the browser bundle

committing .env.local/secrets (security scanners block builds)

3) How do you protect frontend code from backend API changes?

centralize calls in a small API client boundary (single place to update)

defensive parsing (don’t assume fields exist) + safe fallbacks

normalize errors to a user-friendly shape

runtime validation (light guards; optionally schema validation if allowed)

monitor API failures (without tokens/PII) to catch breaking changes early

4) How should tokens be handled safely in frontend auth flows?

use HttpOnly Secure cookies for refresh/session tokens (avoid JS-readable storage)

keep access tokens short-lived and preferably in memory

treat verify/reset URL tokens as sensitive: don’t store, don’t log, clear from URL after use

logout should revoke server-side and clear client state

mitigate XSS with CSP, sanitization, safe rendering, and dependency hygiene


---