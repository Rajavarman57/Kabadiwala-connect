require('dotenv').config();

const path = require('path');
const crypto = require('crypto');
const express = require('express');
const session = require('express-session');

const { initDatabase } = require('./db');
const { requireLogin, requireRole } = require('./middleware/auth');
const { createAuthRouter } = require('./routes/auth');

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Builds and configures the Express application for Module 2.
 * @param {object} [options]
 * @param {string} [options.dbPath] - Optional SQLite database file path.
 * @returns {{ app: express.Express, db: import('node:sqlite').DatabaseSync }}
 */
function createApp(options = {}) {
  const db = initDatabase(options.dbPath);
  const app = express();

  app.use(express.json());
  app.use(
    session({
      secret: process.env.SESSION_SECRET || crypto.randomBytes(32).toString('hex'),
      resave: false,
      saveUninitialized: false,
      cookie: {
        httpOnly: true,
        sameSite: 'lax',
        secure: process.env.NODE_ENV === 'production',
      },
    })
  );

  // Protected root page: redirect to /login.html if not authenticated
  app.get('/', (req, res) => {
    if (!req.session || !req.session.user) {
      return res.redirect('/login.html');
    }
    const { username, role } = req.session.user;
    return res.status(200).send(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Kabadiwala Connect</title>
  <style>
    body { font-family: Arial, sans-serif; padding: 24px; font-size: 16px; }
    button { min-height: 44px; min-width: 120px; padding: 10px 16px; font-size: 16px; cursor: pointer; }
  </style>
</head>
<body>
  <p>Logged in as ${escapeHtml(username)} (${escapeHtml(role)})</p>
  <button id="logout-btn" type="button">Logout</button>
  <script>
    document.getElementById('logout-btn').addEventListener('click', async () => {
      await fetch('/api/auth/logout', { method: 'POST' });
      window.location.href = '/login.html';
    });
  </script>
</body>
</html>`);
  });

  app.use(express.static(path.join(__dirname, 'public')));

  // Public health check endpoint
  app.get('/api/health', (req, res) => {
    res.status(200).json({ status: 'ok' });
  });

  // Authentication routes
  app.use('/api/auth', createAuthRouter(db));

  // TEST ROUTES (Module 2): used to verify requireRole and requireLogin enforcement
  app.get('/api/admin-only', requireRole('admin'), (req, res) => {
    res.status(200).json({ message: 'Admin access granted', user: req.session.user });
  });

  app.get('/api/any-logged-in-user', requireLogin, (req, res) => {
    res.status(200).json({ message: 'Authenticated access granted', user: req.session.user });
  });

  return { app, db };
}

if (require.main === module) {
  const port = Number(process.env.PORT) || 3000;
  const { app } = createApp();
  app.listen(port, () => {
    console.log(`Kabadiwala Connect server listening on http://localhost:${port}`);
  });
}

module.exports = { createApp };
