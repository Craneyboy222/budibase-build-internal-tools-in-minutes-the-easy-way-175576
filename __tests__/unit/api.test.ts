import request from 'supertest';
import app from '../app';

describe('API Endpoints', () => {
  it('should login successfully with valid credentials', async () => {
    const response = await request(app)
      .post('/api/login')
      .send({ username: 'testUser', password: 'securePassword' });
    expect(response.statusCode).toBe(200);
    expect(response.body.token).toBeDefined();
  });

  it('should fail login with invalid credentials', async () => {
    const response = await request(app)
      .post('/api/login')
      .send({ username: 'testUser', password: 'wrongPassword' });
    expect(response.statusCode).toBe(401);
  });
});