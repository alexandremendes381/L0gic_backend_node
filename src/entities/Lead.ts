import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { IsEmail, IsNotEmpty, IsPhoneNumber, IsDateString, Length, IsOptional, MaxLength } from 'class-validator';
import { Transform } from 'class-transformer';

@Entity('leads')
export class Lead {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column({ type: 'varchar', length: 255 })
    @IsNotEmpty({ message: 'Nome é obrigatório' })
    @Length(2, 255, { message: 'Nome deve ter entre 2 e 255 caracteres' })
    name!: string;

    @Column({ type: 'varchar', length: 255, unique: true })
    @IsEmail({}, { message: 'Email deve ser válido' })
    @IsNotEmpty({ message: 'Email é obrigatório' })
    email!: string;

    @Column({ type: 'varchar', length: 20 })
    @IsPhoneNumber('BR', { message: 'Telefone deve ser um número brasileiro válido' })
    @IsNotEmpty({ message: 'Telefone é obrigatório' })
    phone!: string;

    @Column({ type: 'varchar', length: 255 })
    @IsNotEmpty({ message: 'Cargo é obrigatório' })
    @Length(2, 255, { message: 'Cargo deve ter entre 2 e 255 caracteres' })
    position!: string;

    @Column({ type: 'date' })
    @IsDateString({}, { message: 'Data de nascimento deve ser uma data válida (YYYY-MM-DD)' })
    @IsNotEmpty({ message: 'Data de nascimento é obrigatória' })
    @Transform(({ value }) => {
        const date = new Date(value);
        const today = new Date();
        if (date > today) {
            throw new Error('Data de nascimento não pode ser no futuro');
        }
        return value;
    })
    birthDate!: string;

    @Column({ type: 'text' })
    @IsNotEmpty({ message: 'Mensagem é obrigatória' })
    @Length(10, 1000, { message: 'Mensagem deve ter entre 10 e 1000 caracteres' })
    message!: string;

    // Campos UTM para rastreamento de campanhas de marketing
    @Column({ type: 'varchar', length: 255, nullable: true })
    @IsOptional()
    @MaxLength(255, { message: 'UTM Source deve ter no máximo 255 caracteres' })
    utm_source?: string;

    @Column({ type: 'varchar', length: 255, nullable: true })
    @IsOptional()
    @MaxLength(255, { message: 'UTM Medium deve ter no máximo 255 caracteres' })
    utm_medium?: string;

    @Column({ type: 'varchar', length: 255, nullable: true })
    @IsOptional()
    @MaxLength(255, { message: 'UTM Campaign deve ter no máximo 255 caracteres' })
    utm_campaign?: string;

    @Column({ type: 'varchar', length: 255, nullable: true })
    @IsOptional()
    @MaxLength(255, { message: 'UTM Term deve ter no máximo 255 caracteres' })
    utm_term?: string;

    @Column({ type: 'varchar', length: 255, nullable: true })
    @IsOptional()
    @MaxLength(255, { message: 'UTM Content deve ter no máximo 255 caracteres' })
    utm_content?: string;

    // Tracking IDs de plataformas de anúncios
    @Column({ type: 'varchar', length: 255, nullable: true })
    @IsOptional()
    @MaxLength(255, { message: 'Google Click ID deve ter no máximo 255 caracteres' })
    gclid?: string;

    @Column({ type: 'varchar', length: 255, nullable: true })
    @IsOptional()
    @MaxLength(255, { message: 'Facebook Click ID deve ter no máximo 255 caracteres' })
    fbclid?: string;

    @CreateDateColumn()
    createdAt!: Date;

    @UpdateDateColumn()
    updatedAt!: Date;
}