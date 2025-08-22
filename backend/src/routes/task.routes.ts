import { Router } from "express";
import { z } from 'zod';
import { AppDataSource } from "../database/data-source";
import { Task } from "../entities/Task";

import { authMiddleware } from "../middlewares/auth";

const router = Router();

router.use(authMiddleware);
const repo = () => AppDataSource.getRepository(Task);
const createSchema = z.object({title: z.string().min(1)});
const updateSchema = z.object({
    title: z.string().min(1).optional(),
    done: z.boolean().optional(),
});

router.get('/', async (_req, res) => {
    const list = await repo().find({order: {createdAt: 'DESC'}});
    res.json(list);
});

router.post('/', async (req, res, next ) =>{
    try {
        const data = createSchema.parse(req.body);
        const task = repo().create({title: data.title});
        await repo().save(task);
        res.status(201).json(task);
    } catch (e) {
        next(e);
    }
});

router.patch('/:id', async (req , res, next ) => {
    try {
        const { id } = req.params;
        const data = updateSchema.parse(req.body);
        const task = await repo().findOneBy({id});
        if(!task) return res.status(404).json({message: 'Task não encontrada'});
        Object.assign(task, data);
        await repo().save(task);
    } catch (e) {
        next(e);   
    }
});
router.delete('/:id', async (req, res) => {
    const { id }= req.params;
    await repo().delete({id});
    res.status(204).send();
})

export default router;