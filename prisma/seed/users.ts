import { prisma } from '../src/lib/database';

export async function seedUsers() {
  await prisma.user.createMany({
    data: [
      { username: 'admin', email: 'admin@example.com', password_hash: 'hashedpassword' },
      { username: 'user1', email: 'user1@example.com', password_hash: 'hashedpassword' }
    ]
  });
}