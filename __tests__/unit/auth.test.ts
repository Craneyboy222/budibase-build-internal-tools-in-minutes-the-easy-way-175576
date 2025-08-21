import { authenticateUser, authorizeUser } from '../services/auth';
import { User, Role } from '../models';

describe('Authentication Service', () => {
  it('should authenticate a user with valid credentials', async () => {
    const user = new User({ username: 'testUser', password: 'securePassword' });
    const result = await authenticateUser(user.username, user.password);
    expect(result).toBe(true);
  });

  it('should not authenticate a user with invalid credentials', async () => {
    const user = new User({ username: 'testUser', password: 'wrongPassword' });
    const result = await authenticateUser(user.username, user.password);
    expect(result).toBe(false);
  });

  it('should authorize a user with the correct role', async () => {
    const user = new User({ roles: [new Role('admin')] });
    const result = await authorizeUser(user, 'admin');
    expect(result).toBe(true);
  });
});