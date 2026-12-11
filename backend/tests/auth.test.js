const express = require('express');
const request = require('supertest');
const jwt = require('jsonwebtoken');
const auth = require('../auth/Auth');

process.env.JWT_SECRET = 'test-secret';

// Small app with one route that uses the real auth middleware, no database needed
const app = express();
app.get('/protected', auth, (req, res) => res.json({ user: req.user.id }));

describe('auth middleware', () => {
  test('returns 401 when no token is sent', async () => {
    const res = await request(app).get('/protected');
    expect(res.status).toBe(401);
  });

  test('returns 403 for an invalid token', async () => {
    const res = await request(app).get('/protected').set('Authorization', 'Bearer not-a-token');
    expect(res.status).toBe(403);
  });

  test('lets a valid token through and exposes the user', async () => {
    const token = jwt.sign({ id: 'user-1' }, process.env.JWT_SECRET);
    const res = await request(app).get('/protected').set('Authorization', `Bearer ${token}`);
    expect(res.status).toBe(200);
    expect(res.body.user).toBe('user-1');
  });
});
