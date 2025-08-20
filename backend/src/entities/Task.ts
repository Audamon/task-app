import { Entity,PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne } from "typeorm";
import { User } from "./User";

@Entity()
export class Task {
    @PrimaryGeneratedColumn('uuid')
    id!: string;

    @Column({type: 'varchar'})
    title!: string;

    @Column({type: 'boolean',default: false})
    done!: boolean;

    @ManyToOne(()=> User, (user) => user.tasks, { nullable: true})
    owner?: User;

    @CreateDateColumn()
    createdAt!: Date;

    @UpdateDateColumn()
    updatedAt!: Date;
}