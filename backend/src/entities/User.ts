import { Entity, PrimaryGeneratedColumn, Column, OneToMany, BeforeInsert } from "typeorm";
import  {Task} from './Task';
import bcrypt from 'bcrypt';

@Entity()
export class User {
    @PrimaryGeneratedColumn('uuid')
    id!: string;

    @Column({type: 'varchar',unique: true})
    email!: string;

    @Column({type: 'varchar'})
    passwordHash!: string;

    @OneToMany(() => Task, (task) => task.owner)
    tasks!: Task[];

    @BeforeInsert()
    async hashPassword() {
        this.passwordHash = await bcrypt.hash(this.passwordHash, 10)
    }
    async comparePassword(password: string) {
        return bcrypt.compare(password, this.passwordHash);
    }
}