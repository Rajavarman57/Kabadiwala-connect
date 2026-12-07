# Kabadiwala Connect

A web-based prototype designed to formalize household dry recyclable collection in Indian urban wards—keeping the **kabadiwala** (informal waste collector) as the trusted doorstep collector while adding a unique collector ID, transparent recycler pricing, server-side digital transaction records, a tamper-evident chain of custody, and municipal ward coverage analytics.

---

## Project Team
- **RAJAVARMAN R A** (`922524205128`)
- **THIRUVASAGAM V** (`922524205173`)

---

## Tech Stack
- **Runtime:** Node.js `>=22.5`
- **Web Framework:** Express (`express`)
- **Database:** SQLite via Node.js built-in `node:sqlite` (`DatabaseSync`)
- **Authentication & Security:** `express-session`, `bcryptjs`, `express-rate-limit`, `dotenv`
- **Testing:** Node.js built-in test runner (`node:test`) + `supertest`

> **Note:** When starting the server or running tests, `node:sqlite` prints an `ExperimentalWarning` to the console. This is expected behavior in Node.js 22.5+ and does not affect functionality.

---

## Prerequisites
- **Node.js 22.5 or later** (`node -v` to verify)
- **npm** (bundled with Node.js)

---

## Setup & Running Locally

1. **Clone the repository and install dependencies:**
   ```bash
   git clone https://github.com/Rajavarman57/Kabadiwala-connect.git
   cd Kabadiwala-connect
   npm install
   ```

2. **Optional environment variables** (defaults are used if omitted):
   - `PORT` — HTTP port (default: `3000`)
   - `ADMIN_USERNAME` — initial seeded admin username (default: `admin`)
   - `ADMIN_PASSWORD` — initial seeded admin password (if omitted, a random password is generated and printed once to the console on first startup)
   - `SESSION_SECRET` — secret key for signing session cookies (if omitted, a random secret is generated per run)
   - `NODE_ENV` — set to `production` to enable `secure: true` on session cookies

3. **Start the server:**
   ```bash
   npm start
   ```
   Open `http://localhost:3000` in your browser. Unauthenticated requests to `/` redirect to `/login.html`.

---

## Running Automated Tests

```bash
npm test
```

The Module 2 test suite (`tests/auth.test.js`) uses a separate `data/test.db` database that is deleted before each run and verifies:
- `TC-M2-01`: Login returns `200`, role, and sets an `HttpOnly`, `SameSite=Lax` session cookie.
- `TC-M2-02`: Wrong password and unknown username both return `401` with the same generic error message.
- `TC-M2-03`: Passwords are stored as `bcryptjs` hashes (cost factor 10), never plaintext.
- `TC-M2-04`: `GET /api/auth/me` returns `401` before login and after `POST /api/auth/logout`.
- `TC-M2-05`: `requireRole` returns `401` unauthenticated, `403` for wrong role, and `200` for authorized role.
- `TC-M2-06`: 6th failed login for the same username returns `429` (rate limit: 5 failed attempts / 15 min).
- `TC-M2-07`: Protected `/api/*` routes reject unauthenticated access with `401`.

---

## Project Structure

```text
├── db.js                          # SQLite initialization (node:sqlite) & initial admin seeding
├── server.js                      # Express app, session config, protected /, health & test routes
├── middleware/
│   └── auth.js                    # requireLogin and requireRole(...roles) middleware
├── routes/
│   └── auth.js                    # /api/auth/login, /api/auth/logout, /api/auth/me + rate limiter
├── public/
│   └── login.html                 # Plain-English login form (>= 44px tap targets)
├── tests/
│   └── auth.test.js               # Module 2 automated integration tests
├── docs/
│   ├── 01-requirement-analysis.md # Full Software Requirements Specification (SRS)
│   ├── 01-requirement-analysis.pdf# PDF export of the SRS
│   └── 02-module-auth.md          # Module 2 endpoints, architecture, and test results
├── package.json
└── .gitignore
```

---

## Implemented Modules (Build Progress)
- **Module 1 — Requirement Analysis and Planning:** Complete ([docs/01-requirement-analysis.md](docs/01-requirement-analysis.md))
- **Module 2 — Authentication and Role-Based Access:** Complete ([docs/02-module-auth.md](docs/02-module-auth.md))
- **Modules 3–8:** Planned per the 21-day schedule in the SRS (Registration & Master Data, Price Board, Transactions & Earnings, Chain of Custody, Admin Dashboard, Testing & Demo).
