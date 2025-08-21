import { Router } from "express";
import { AppDataSource } from "../database/data-source";
import { User } from "../entities/User";
import { z } from 'zod';
import jwt  from "jsonwebtoken";
import { env } from "../config/env";

const router = Router();
const userRepo = () => AppDataSource.getRepository(User);

const registerSchema = z.object({
    email: z.string().email(),
    password: z.string().min(6),
});
const loginSchema = z.object({
    email: z.string().email(),
    password: z.string().min(6),
});
router.post('/register', async (req , res , next ) => {
    try {
        const data = registerSchema.parse(req.body);
        const exist = await userRepo().findOneBy({email: data.email});
        if(exist) return res.status(409).json({message: 'Email já registrado'});

        const user = userRepo().create({email: data.email, passwordHash: data.password});
        await userRepo().save(user);

        const token = jwt.sign({userId: user.id}, env.JWT_SECRET, {expiresIn: '7d'});
        res.status(201).json({token, user: {id: user.id, email: user.email} });
    } catch (e) {
        next(e);
        
    }
    
})

router.post('/login', async (req, res, next) => {
  try {
    const data = loginSchema.parse(req.body);
    const user = await userRepo().findOneBy({ email: data.email });
    if (!user) return res.status(401).json({ message: 'Credenciais inválidas' });

    const isValid = await user.comparePassword(data.password);
    if (!isValid) return res.status(401).json({ message: 'Credenciais inválidas' });

    const token = jwt.sign({ userId: user.id }, env.JWT_SECRET, { expiresIn: '7d' });

    res.json({ token, user: { id: user.id, email: user.email } });
  } catch (e) {
    next(e);
  }
});

export default router;