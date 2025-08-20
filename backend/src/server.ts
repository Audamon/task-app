import 'reflect-metadata';
import { app } from './app';
import { env } from './config/env';
import { AppDataSource } from './database/data-source';

AppDataSource.initialize()
    .then(()=>{
        app.listen(Number(env.PORT), () => {
            console.log(`API rodando em http://localhost:${env.PORT}`);
        });
    })
    .catch((err) => {
        console.error('Erro ao conectar no banco: ', err);
        process.exit(1);
    });