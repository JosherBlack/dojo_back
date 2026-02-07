import { SequelizeModuleOptions } from '@nestjs/sequelize';



export const dataBaseConfig: SequelizeModuleOptions = {
  dialect: 'postgres',
  host: 'ep-rapid-shape-aikwxsl2-pooler.c-4.us-east-1.aws.neon.tech',
  port: 5432,
  username: 'neondb_owner',
  password: 'npg_T8clQ5zZgtPx',
  database: 'neondb',
  ssl: true,
  dialectOptions: {
    ssl: {
      require: true,
      rejectUnauthorized: false,
    },
  },
  autoLoadModels: true,
  synchronize: true,
};

