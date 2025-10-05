import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { IsNotEmpty, IsNumber, Min } from 'class-validator';

@Entity('number_config')
export class NumberConfig {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column({ type: 'integer', nullable: false })
    @IsNotEmpty({ message: 'Valor é obrigatório' })
    @IsNumber({}, { message: 'Valor deve ser um número válido' })
    @Min(0, { message: 'Valor deve ser maior ou igual a 0' })
    value!: number;

    @CreateDateColumn()
    createdAt!: Date;

    @UpdateDateColumn()
    updatedAt!: Date;
}