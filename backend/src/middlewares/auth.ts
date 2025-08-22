import { Request, Response,NextFunction } from "express";
import jwt from 'jsonwebtoken';
import { env } from "../config/env";
import { AppDataSource } from "../database/data-source";
import { User } from "../entities/User";

interface JwtPayload {
    userId: string;
}

export async function authMiddleware(req: Request, res: Response, next: NextFunction) {
    const authHeder = req.headers.authorization;
    if(!authHeder) return res.status(401).json({message: 'Token não fornecido'});

    const [, token] = authHeder.split(' ');

    try {
        const payload = jwt.verify(token, env.JWT_SECRET) as JwtPayload;
        const user = await AppDataSource.getRepository(User).findOneBy({id: payload.userId});
        if(!user) return res.status(401).json({message: 'Usuário não encontrado'});

        (req as any).user = user;
        next();
    } catch (error) {
        return res.status(401).json({message: 'Token inválido'});
    }
}