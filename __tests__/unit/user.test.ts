import { getUserById, createUser } from '../services/user';
import { User } from '../models';

describe('User Service', () => {
  it('should retrieve a user by ID', async () => {
    const user = new User({ id: 1, username: 'testUser' });
    jest.spyOn(User, 'findById').testResolvedValue(user);
    const result = await getUserById(1);
    expect(result).toEqual(user);
  });

  it('should create a new user', async () => {
    const userData = { username: 'newUser', password: 'securePassword' };
    jest.spyOn(User.prototype, 'save').testResolvedValue(new User(userData));
    const result = await createUser(userData);
    expect(result.username).toEqual('newUser');
  });
});