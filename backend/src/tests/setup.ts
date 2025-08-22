import { AppDataSource } from "../database/data-source";


beforeAll(async () => {
    await AppDataSource.initialize();
    await AppDataSource.synchronize(true);
});

afterAll( async ()=> {
    await AppDataSource.destroy();
});