import request from 'supertest';
import app from '../app';
import { User } from '../models';

beforeAll(async () => {
  await User.create({ username: 'testUser', password: 'securePassword' });
});

describe('Authentication Integration', () => {
  it('should authenticate user and return token', async () => {
    const response = await request(app)
      .post('/api/login')
      .send({ username: 'testUser', password: 'securePassword' });
    expect(response.statusCode).toBe(200);
    expect(response.body.token).toBeTruthy();
  });
});