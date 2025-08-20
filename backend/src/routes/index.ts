import { Router } from "express";
import taskRoutes from './task.routes';

const routes = Router();
routes.get('/health', (_req , res ) => res.json({ok: true, time: new Date().toISOString()}));
routes.use('/tasks', taskRoutes);

export default routes;