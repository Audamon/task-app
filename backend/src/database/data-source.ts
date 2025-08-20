import 'reflect-metadata';
import { DataSource } from 'typeorm';
import { env } from '../config/env';
import {User} from '../entities/User';
import {Task} from '../entities/Task';

export const AppDataSource = new DataSource({
    type: 'postgres',
    host: env.DB_HOST,
    port: env.DB_PORT,
    username: env.DB_USER,
    password: env.DB_PASS,
    database: env.DB_NAME,
    synchronize: false,
    logging: false,
    entities: [User, Task],
    migrations: ['src/migrations/*.ts'],
});