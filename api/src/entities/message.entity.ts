import {Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn} from 'typeorm';
import {User} from './user.entity';

@Entity()
export class Message {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column()
    text!: string;

    @CreateDateColumn()
    createdAt!: Date;

    @ManyToOne(() => User, {eager: true})
    user!: User;
}