export const createTestUser = async (overrides = {}) => {
  const user = await Users.create({
    name: 'Test User',
    email: 'testuser@example.com',
    ...overrides
  });
  return user;
};

// Add more helper functions as needed