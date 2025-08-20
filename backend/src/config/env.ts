import * as dotenv from 'dotenv';
import { z } from 'zod';

dotenv.config();

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.string().default('4000'),

  DB_HOST: z.string(),
  DB_PORT: z.string().transform((v) => parseInt(v, 10)),
  DB_USER: z.string(),
  DB_PASS: z.string(),
  DB_NAME: z.string(),

  CORS_ORIGIN: z.string().optional(),
  JWT_SECRET: z.string().default('dev-secret'),
});

export const env = envSchema.parse(process.env);
