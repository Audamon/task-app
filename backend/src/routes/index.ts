import { Router } from "express";
import taskRoutes from './task.routes';
import authRoutes from './auth.routes';

const routes = Router();
routes.get('/health', (_req , res ) => res.json({ok: true, time: new Date().toISOString()}));
routes.use('/tasks', taskRoutes);
routes.use('/auth', authRoutes);

export default routes;