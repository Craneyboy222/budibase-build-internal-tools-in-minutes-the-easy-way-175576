import request from 'supertest';
import app from '../src/app';
import { db } from '../src/db';

describe('Database Integration Tests', () => {
  beforeAll(async () => {
    await db.connect();
  });

  afterAll(async () => {
    await db.disconnect();
  });

  test('GET /api/users should return list of users', async () => {
    const response = await request(app).get('/api/users').set('Authorization', 'Bearer token');
    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
  });

  test('POST /api/users should create a new user', async () => {
    const response = await request(app)
      .post('/api/users')
      .set('Authorization', 'Bearer token')
      .send({ name: 'New User', email: 'newuser@example.com' });
    expect(response.status).toBe(201);
    expect(response.body.email).toBe('newuser@example.com');
  });

  // Add more integration tests for other endpoints
});