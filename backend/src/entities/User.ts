import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from "typeorm";
import  {Task} from './Task'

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
}