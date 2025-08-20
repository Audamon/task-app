import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import routes from './routes';
import { env } from './config/env';
import { errorHandler } from './middlewares/errors';

export const app = express();

app.use(cors({origin: env.CORS_ORIGIN ? [env.CORS_ORIGIN] : true, credentials: true}));
app.use(morgan('dev'));
app.use(express.json());

app.use('/api', routes);

app.use(errorHandler);