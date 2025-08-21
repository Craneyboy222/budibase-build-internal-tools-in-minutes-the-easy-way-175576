import { db } from '../src/db';

beforeAll(async () => {
  await db.connect();
  await db.sync({ force: true });
});

afterAll(async () => {
  await db.disconnect();
});