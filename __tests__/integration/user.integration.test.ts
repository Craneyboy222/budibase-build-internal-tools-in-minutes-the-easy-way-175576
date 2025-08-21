import request from 'supertest';
import app from '../app';
import { User } from '../models';

describe('User Integration', () => {
  it('should fetch all users', async () => {
    const response = await request(app)
      .get('/api/users')
      .set('Authorization', `Bearer validToken`);
    expect(response.statusCode).toBe(200);
    expect(response.body).toBeInstanceOf(Array);
  });
});