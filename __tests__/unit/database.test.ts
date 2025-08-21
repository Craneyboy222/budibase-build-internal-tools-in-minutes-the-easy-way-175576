import { db } from '../src/db';
import { Users, Roles, Permissions, Projects, Templates, Components, DataSources, ActivityLogs } from '../src/models';

describe('Database Unit Tests', () => {
  beforeAll(async () => {
    await db.connect();
  });

  afterAll(async () => {
    await db.disconnect();
  });

  test('should create a user', async () => {
    const user = await Users.create({ name: 'Test User', email: 'test@example.com' });
    expect(user.id).toBeDefined();
  });

  test('should assign a role to a user', async () => {
    const role = await Roles.create({ name: 'Admin' });
    const user = await Users.findOne({ where: { email: 'test@example.com' }});
    await user.addRole(role);
    const roles = await user.getRoles();
    expect(roles.length).toBe(1);
    expect(roles[0].name).toBe('Admin');
  });

  // Add more unit tests for other models and relations
});