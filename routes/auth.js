const express = require('express');
const bcrypt = require('bcryptjs');
const rateLimit = require('express-rate-limit');

const LOGIN_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const MAX_FAILED_LOGIN_ATTEMPTS = 5;
const GENERIC_AUTH_ERROR = 'Invalid username or password';

/**
 * Creates the authentication router backed by the provided SQLite database.
 * @param {import('node:sqlite').DatabaseSync} db
 * @returns {express.Router}
 */
function createAuthRouter(db) {
  const router = express.Router();

  const loginLimiter = rateLimit({
    windowMs: LOGIN_WINDOW_MS,
    max: MAX_FAILED_LOGIN_ATTEMPTS,
    skipSuccessfulRequests: true,
    standardHeaders: true,
    legacyHeaders: false,
    keyGenerator: (req) => {
      const raw = typeof req.body?.username === 'string' ? req.body.username.trim().toLowerCase() : '';
      return raw || 'anonymous';
    },
    handler: (req, res) => {
      res.status(429).json({
        error: 'Too many failed login attempts. Please try again after 15 minutes.',
      });
    },
  });

  // POST /api/auth/login
  router.post('/login', loginLimiter, (req, res) => {
    const username = typeof req.body?.username === 'string' ? req.body.username.trim() : '';
    const password = typeof req.body?.password === 'string' ? req.body.password : '';

    if (!username || !password) {
      return res.status(401).json({ error: GENERIC_AUTH_ERROR });
    }

    const user = db
      .prepare('SELECT id, username, password_hash, role, linked_entity_id FROM users WHERE username = ?')
      .get(username);

    if (!user || !bcrypt.compareSync(password, user.password_hash)) {
      return res.status(401).json({ error: GENERIC_AUTH_ERROR });
    }

    req.session.user = {
      id: user.id,
      username: user.username,
      role: user.role,
      linked_entity_id: user.linked_entity_id,
    };

    return res.status(200).json({
      username: user.username,
      role: user.role,
    });
  });

  // POST /api/auth/logout
  router.post('/logout', (req, res) => {
    if (!req.session) {
      return res.status(200).json({ message: 'Logged out' });
    }
    return req.session.destroy((err) => {
      if (err) {
        return res.status(500).json({ error: 'Failed to log out' });
      }
      res.clearCookie('connect.sid');
      return res.status(200).json({ message: 'Logged out' });
    });
  });

  // GET /api/auth/me
  router.get('/me', (req, res) => {
    if (!req.session || !req.session.user) {
      return res.status(401).json({ error: 'Not authenticated' });
    }
    return res.status(200).json(req.session.user);
  });

  return router;
}

module.exports = {
  createAuthRouter,
  LOGIN_WINDOW_MS,
  MAX_FAILED_LOGIN_ATTEMPTS,
};
