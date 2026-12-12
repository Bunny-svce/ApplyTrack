import { before, after, beforeEach, test } from 'node:test';
import assert from 'node:assert/strict';
import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';
import request from 'supertest';

process.env.JWT_SECRET = 'test_secret_that_is_long_enough_for_tests';
process.env.CLIENT_URL = 'http://localhost:5173';

let mongo;
let app;
let token;
let applicationId;

before(async () => {
  mongo = await MongoMemoryServer.create();
  await mongoose.connect(mongo.getUri());
  const module = await import('../src/app.js');
  app = module.default;
});

beforeEach(async () => {
  const collections = mongoose.connection.collections;
  for (const key of Object.keys(collections)) await collections[key].deleteMany({});
});

after(async () => {
  await mongoose.disconnect();
  await mongo.stop();
});

test('health endpoint responds', async () => {
  const res = await request(app).get('/api/health');
  assert.equal(res.status, 200);
  assert.equal(res.body.status, 'ok');
});

test('register, authenticate, and reject invalid credentials', async () => {
  const created = await request(app).post('/api/auth/register').send({
    name: 'Test User', email: 'test@example.com', password: 'password123'
  });
  assert.equal(created.status, 201);
  assert.ok(created.body.token);
  token = created.body.token;

  const badLogin = await request(app).post('/api/auth/login').send({
    email: 'test@example.com', password: 'wrongpassword'
  });
  assert.equal(badLogin.status, 401);

  const me = await request(app).get('/api/auth/me').set('Authorization', `Bearer ${token}`);
  assert.equal(me.status, 200);
  assert.equal(me.body.user.email, 'test@example.com');
});

test('protect application routes and support CRUD plus stats', async () => {
  const user = await request(app).post('/api/auth/register').send({
    name: 'Job Seeker', email: 'jobs@example.com', password: 'password123'
  });
  const auth = `Bearer ${user.body.token}`;

  const denied = await request(app).get('/api/applications');
  assert.equal(denied.status, 401);

  const created = await request(app).post('/api/applications').set('Authorization', auth).send({
    company: 'Acme', role: 'Frontend Developer', status: 'Applied'
  });
  assert.equal(created.status, 201);
  applicationId = created.body.application._id;

  const updated = await request(app).put(`/api/applications/${applicationId}`).set('Authorization', auth).send({ status: 'Interview' });
  assert.equal(updated.status, 200);
  assert.equal(updated.body.application.status, 'Interview');

  const list = await request(app).get('/api/applications?search=Acme').set('Authorization', auth);
  assert.equal(list.body.applications.length, 1);

  const stats = await request(app).get('/api/applications/stats').set('Authorization', auth);
  assert.equal(stats.body.total, 1);
  assert.equal(stats.body.interviews, 1);

  const removed = await request(app).delete(`/api/applications/${applicationId}`).set('Authorization', auth);
  assert.equal(removed.status, 200);
});
