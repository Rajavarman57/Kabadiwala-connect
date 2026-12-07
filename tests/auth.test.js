const fs = require('fs');
const path = require('path');
const { describe, it, before, after } = require('node:test');
const assert = require('node:assert/strict');
const request = require('supertest');
const bcrypt = require('bcryptjs');

const { createApp } = require('../server');
const { BCRYPT_COST } = require('../db');

const TEST_DB_PATH = path.join(__dirname, '..', 'data', 'test.db');
const ADMIN_USER = 'testadmin';
const ADMIN_PASS = 'StrongAdmin#2026';
const KABADI_USER = 'testkabadi';
const KABADI_PASS = 'StrongKabadi#2026';

describe('Module 2: Authentication and Role-Based Access', () => {
  let app;
  let db;

  before(() => {
    if (fs.existsSync(TEST_DB_PATH)) {
      fs.unlinkSync(TEST_DB_PATH);
    }
    process.env.ADMIN_USERNAME = ADMIN_USER;
    process.env.ADMIN_PASSWORD = ADMIN_PASS;
    process.env.SESSION_SECRET = 'test-session-secret-for-m2';

    const instance = createApp({ dbPath: TEST_DB_PATH });
    app = instance.app;
    db = instance.db;

    // Insert a non-admin user for role enforcement testing
    const kabadiHash = bcrypt.hashSync(KABADI_PASS, BCRYPT_COST);
    db.prepare(
      'INSERT INTO users (username, password_hash, role, linked_entity_id, created_at) VALUES (?, ?, ?, ?, ?)'
    ).run(KABADI_USER, kabadiHash, 'kabadiwala', 1, new Date().toISOString());
  });

  after(() => {
    if (db) {
      db.close();
    }
  });

  it('TC-M2-01: correct login returns 200, role, and sets a session cookie with httpOnly', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({ username: ADMIN_USER, password: ADMIN_PASS });

    assert.equal(res.status, 200);
    assert.equal(res.body.username, ADMIN_USER);
    assert.equal(res.body.role, 'admin');

    const cookies = res.headers['set-cookie'];
    assert.ok(Array.isArray(cookies) && cookies.length > 0, 'Expected set-cookie header');
    assert.match(cookies[0], /HttpOnly/i);
    assert.match(cookies[0], /SameSite=Lax/i);
  });

  it('TC-M2-02: wrong password and unknown username both return 401 with the same message', async () => {
    const wrongPassRes = await request(app)
      .post('/api/auth/login')
      .send({ username: ADMIN_USER, password: 'WrongPassword123' });

    const unknownUserRes = await request(app)
      .post('/api/auth/login')
      .send({ username: 'nonexistent_user', password: 'WrongPassword123' });

    assert.equal(wrongPassRes.status, 401);
    assert.equal(unknownUserRes.status, 401);
    assert.equal(wrongPassRes.body.error, unknownUserRes.body.error);
  });

  it('TC-M2-03: stored password_hash is not equal to the plaintext password, and bcrypt.compare succeeds', () => {
    const row = db.prepare('SELECT password_hash FROM users WHERE username = ?').get(ADMIN_USER);
    assert.ok(row, 'Seeded admin user should exist');
    assert.notEqual(row.password_hash, ADMIN_PASS);
    assert.equal(bcrypt.compareSync(ADMIN_PASS, row.password_hash), true);
  });

  it('TC-M2-04: GET /api/auth/me returns 401 without login; logout then /me returns 401', async () => {
    const unauthRes = await request(app).get('/api/auth/me');
    assert.equal(unauthRes.status, 401);

    const agent = request.agent(app);
    const loginRes = await agent
      .post('/api/auth/login')
      .send({ username: ADMIN_USER, password: ADMIN_PASS });
    assert.equal(loginRes.status, 200);

    const meRes = await agent.get('/api/auth/me');
    assert.equal(meRes.status, 200);
    assert.equal(meRes.body.username, ADMIN_USER);

    const logoutRes = await agent.post('/api/auth/logout');
    assert.equal(logoutRes.status, 200);

    const afterLogoutMe = await agent.get('/api/auth/me');
    assert.equal(afterLogoutMe.status, 401);
  });

  it('TC-M2-05: requireRole: unauthenticated returns 401; non-admin returns 403; admin returns 200', async () => {
    const unauthRes = await request(app).get('/api/admin-only');
    assert.equal(unauthRes.status, 401);

    const kabadiAgent = request.agent(app);
    const kabadiLogin = await kabadiAgent
      .post('/api/auth/login')
      .send({ username: KABADI_USER, password: KABADI_PASS });
    assert.equal(kabadiLogin.status, 200);

    const forbiddenRes = await kabadiAgent.get('/api/admin-only');
    assert.equal(forbiddenRes.status, 403);

    const adminAgent = request.agent(app);
    const adminLogin = await adminAgent
      .post('/api/auth/login')
      .send({ username: ADMIN_USER, password: ADMIN_PASS });
    assert.equal(adminLogin.status, 200);

    const okRes = await adminAgent.get('/api/admin-only');
    assert.equal(okRes.status, 200);
    assert.equal(okRes.body.user.role, 'admin');
  });

  it('TC-M2-06: sixth failed login for the same username returns 429', async () => {
    const targetUser = 'ratelimit_user';
    for (let i = 1; i <= 5; i += 1) {
      const res = await request(app)
        .post('/api/auth/login')
        .send({ username: targetUser, password: 'bad-password' });
      assert.equal(res.status, 401, `Attempt ${i} should return 401`);
    }

    const sixthRes = await request(app)
      .post('/api/auth/login')
      .send({ username: targetUser, password: 'bad-password' });
    assert.equal(sixthRes.status, 429);
    assert.ok(sixthRes.body.error, '429 response should include JSON error message');
  });

  it('TC-M2-07: no route under /api except /api/auth/login, /api/auth/me, and /api/health returns data without login', async () => {
    const protectedGetRoutes = ['/api/admin-only', '/api/any-logged-in-user'];
    for (const route of protectedGetRoutes) {
      const res = await request(app).get(route);
      assert.equal(res.status, 401, `${route} should return 401 without login`);
    }

    const healthRes = await request(app).get('/api/health');
    assert.equal(healthRes.status, 200);
    assert.equal(healthRes.body.status, 'ok');
  });
});
