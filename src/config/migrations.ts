import { resolve } from 'path';
import { Umzug, SequelizeStorage } from 'umzug';
import { Sequelize } from 'sequelize';

const sequelize = new Sequelize(Env.DATABASE_URL);

export const migrator = new Umzug({
  migrations: {
    glob: resolve(__dirname, '../migrations/*.js'),
  },
  storage: new SequelizeStorage({ sequelize }),
  context: sequelize.getQueryInterface(),
  logger: console,
});