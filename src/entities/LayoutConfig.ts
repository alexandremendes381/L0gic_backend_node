import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { IsNotEmpty, IsNumber, Min, Length } from 'class-validator';

@Entity('layout_config')
export class LayoutConfig {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column({ type: 'integer', nullable: false })
    @IsNotEmpty({ message: 'Valor é obrigatório' })
    @IsNumber({}, { message: 'Valor deve ser um número válido' })
    @Min(0, { message: 'Valor deve ser maior ou igual a 0' })
    value!: number;

    @Column({ type: 'varchar', length: 255, nullable: true })
    @Length(2, 255, { message: 'Nome do usuário deve ter entre 2 e 255 caracteres' })
    lastUpdatedBy?: string;

    @CreateDateColumn()
    createdAt!: Date;

    @UpdateDateColumn()
    updatedAt!: Date;
}