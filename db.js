const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { DatabaseSync } = require('node:sqlite');
const bcrypt = require('bcryptjs');

const BCRYPT_COST = 10;

/**
 * Opens the SQLite database using Node's built-in node:sqlite module,
 * initializes the users table, and seeds an initial admin user if empty.
 * @param {string} [dbFilePath] - Optional override path for the SQLite file.
 * @returns {DatabaseSync} Initialized SQLite database instance.
 */
function initDatabase(dbFilePath) {
  const resolvedPath = dbFilePath || process.env.DB_PATH || path.join(__dirname, 'data', 'kabadiwala.db');
  fs.mkdirSync(path.dirname(resolvedPath), { recursive: true });

  const db = new DatabaseSync(resolvedPath);

  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY,
      username TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      role TEXT NOT NULL CHECK(role IN ('admin','kabadiwala','recycler','household')),
      linked_entity_id INTEGER,
      created_at TEXT NOT NULL
    )
  `);

  seedAdminUser(db);
  return db;
}

/**
 * Seeds one admin user when the users table is empty.
 * Reads ADMIN_USERNAME and ADMIN_PASSWORD from environment variables,
 * or generates a random password once and logs it to the console.
 * @param {DatabaseSync} db
 */
function seedAdminUser(db) {
  const row = db.prepare('SELECT COUNT(*) AS count FROM users').get();
  if (row.count > 0) {
    return;
  }

  const username = (process.env.ADMIN_USERNAME || 'admin').trim();
  const hasEnvPassword = Boolean(process.env.ADMIN_PASSWORD);
  const password = hasEnvPassword
    ? process.env.ADMIN_PASSWORD
    : crypto.randomBytes(12).toString('base64url');

  const passwordHash = bcrypt.hashSync(password, BCRYPT_COST);
  const createdAt = new Date().toISOString();

  db.prepare(
    'INSERT INTO users (username, password_hash, role, linked_entity_id, created_at) VALUES (?, ?, ?, ?, ?)'
  ).run(username, passwordHash, 'admin', null, createdAt);

  if (!hasEnvPassword) {
    console.log(`[Seed] Created initial admin user "${username}" with generated password: ${password}`);
  }
}

module.exports = {
  initDatabase,
  BCRYPT_COST,
};
