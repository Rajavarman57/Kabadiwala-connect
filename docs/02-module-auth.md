# Module 2: Authentication and Role-Based Access

> **Driver Decision:** This module uses Node.js built-in `node:sqlite` (`DatabaseSync`) instead of `better-sqlite3` because `better-sqlite3` had no prebuilt binary for Node `v24.16.0` on Windows and failed native compilation due to missing Python/C++ build tools.

## 1. Endpoints Table

| Method | Path | Roles Allowed | Success Code | Error Codes | Purpose |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `GET` | `/` | Any authenticated user | `200` (HTML) | `302` (redirects to `/login.html` if unauthenticated) | Displays logged-in username/role and logout button |
| `GET` | `/login.html` | Public | `200` (HTML) | — | Login page |
| `GET` | `/api/health` | Public | `200` | — | Health check endpoint |
| `POST` | `/api/auth/login` | Public | `200` | `401` (invalid credentials), `429` (rate limit exceeded) | Authenticates user and creates session |
| `POST` | `/api/auth/logout` | Any (destroys active session) | `200` | `500` (session destroy failure) | Destroys session and clears cookie |
| `GET` | `/api/auth/me` | Any authenticated user | `200` | `401` (not authenticated) | Returns current session user |
| `GET` | `/api/admin-only` | `admin` (Test route) | `200` | `401` (unauthenticated), `403` (wrong role) | Verifies `requireRole('admin')` |
| `GET` | `/api/any-logged-in-user` | Any authenticated user (Test route) | `200` | `401` (unauthenticated) | Verifies `requireLogin` |

## 2. How Session and Role Checks Work

1. When a user submits valid credentials to `POST /api/auth/login`, the server verifies the password against the `bcryptjs` hash stored in SQLite and writes the user's `id`, `username`, `role`, and `linked_entity_id` into `req.session.user`.
2. `express-session` issues a session cookie configured with `httpOnly: true`, `sameSite: 'lax'`, and `secure: true` when `NODE_ENV` is `'production'`.
3. On subsequent requests, `requireLogin` checks whether `req.session.user` exists and returns HTTP `401` JSON if the caller is unauthenticated.
4. `requireRole(...roles)` first verifies that `req.session.user` exists (returning `401` if missing) and then checks whether `req.session.user.role` is included in the allowed roles list, returning HTTP `403` JSON if unauthorized.
5. Calling `POST /api/auth/logout` destroys the server-side session and clears the `connect.sid` cookie so subsequent requests are rejected with `401`.

## 3. Automated Test Results

Executed via `npm test` (`node --test tests/auth.test.js`) against `data/test.db`:

| Test ID | Description | Result |
| :--- | :--- | :--- |
| `TC-M2-01` | Correct login returns `200`, role, and sets a session cookie with `HttpOnly` | PASS |
| `TC-M2-02` | Wrong password and unknown username both return `401` with the same message | PASS |
| `TC-M2-03` | Stored `password_hash` is not plaintext and `bcrypt.compareSync` succeeds | PASS |
| `TC-M2-04` | `GET /api/auth/me` returns `401` without login; logout then `/me` returns `401` | PASS |
| `TC-M2-05` | `requireRole`: unauthenticated returns `401`; non-admin returns `403`; admin returns `200` | PASS |
| `TC-M2-06` | Sixth failed login for the same username returns `429` | PASS |
| `TC-M2-07` | Protected `/api` routes return `401` without login; `/api/health` returns `200` | PASS |
