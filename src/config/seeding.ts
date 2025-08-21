import { resolve } from 'path';
import { Umzug, SequelizeStorage } from 'umzug';
import { Sequelize } from 'sequelize';

const sequelize = new Sequelize(Env.DATABASE_URL);

export const seeder = new Umzug({
  migrations: {
    glob: resolve(__dirname, '../seeders/*.js'),
  },
  storage: new SequelizeStorage({ sequelize }),
  context: sequelize.getQueryInterface(),
  logger: console,
});