import request from 'supertest';
import { app } from '../app';
import { AppDataSource } from '../database/data-source';
import { User } from '../entities/User';


describe('Task API', () => {
    let token: string;

    beforeAll(async () => {
        const userRepo = AppDataSource.getRepository(User);
        const user = userRepo.create({email: 'test@example.com', passwordHash: '123456'});
         await userRepo.save(user);

        const res = await request(app)
        .post('/api/auth/login')
        .send({email: 'test@example.com', password: '123456'});
       

        token = res.body.token;
        if (!token) throw new Error('Login falhou: token não retornado');
    });

    it('Should create a task', async () => {
        const res = await request(app)
        .post('/api/tasks')
        .set('Authorization', `Bearer ${token}`)
        .send({title: 'Test Task'});
        
        expect(res.status).toBe(201);
        expect(res.body.title).toBe('Test Task');
        expect(res.body.done).toBe(false);
    });

    it('should get tasks', async () => {
        const res = await request(app)
        .get('/api/tasks')
        .set('Authorization', `Bearer ${token}`);
        
        expect(res.status).toBe(200);
        expect(res.body.length).toBeGreaterThan(0);
    })
});