import { IsEmail, IsNotEmpty, IsPhoneNumber, IsDateString, Length, IsOptional, MaxLength } from 'class-validator';
import { Transform } from 'class-transformer';

export class CreateLeadDto {
    @IsNotEmpty({ message: 'Nome é obrigatório' })
    @Length(2, 255, { message: 'Nome deve ter entre 2 e 255 caracteres' })
    name!: string;

    @IsEmail({}, { message: 'Email deve ser válido' })
    @IsNotEmpty({ message: 'Email é obrigatório' })
    email!: string;

    @IsPhoneNumber('BR', { message: 'Telefone deve ser um número brasileiro válido' })
    @IsNotEmpty({ message: 'Telefone é obrigatório' })
    phone!: string;

    @IsNotEmpty({ message: 'Cargo é obrigatório' })
    @Length(2, 255, { message: 'Cargo deve ter entre 2 e 255 caracteres' })
    position!: string;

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

    @IsNotEmpty({ message: 'Mensagem é obrigatória' })
    @Length(10, 1000, { message: 'Mensagem deve ter entre 10 e 1000 caracteres' })
    message!: string;

    // Campos UTM opcionais para rastreamento de campanhas
    @IsOptional()
    @MaxLength(255, { message: 'UTM Source deve ter no máximo 255 caracteres' })
    utm_source?: string;

    @IsOptional()
    @MaxLength(255, { message: 'UTM Medium deve ter no máximo 255 caracteres' })
    utm_medium?: string;

    @IsOptional()
    @MaxLength(255, { message: 'UTM Campaign deve ter no máximo 255 caracteres' })
    utm_campaign?: string;

    @IsOptional()
    @MaxLength(255, { message: 'UTM Term deve ter no máximo 255 caracteres' })
    utm_term?: string;

    @IsOptional()
    @MaxLength(255, { message: 'UTM Content deve ter no máximo 255 caracteres' })
    utm_content?: string;

    // Tracking IDs opcionais de plataformas de anúncios
    @IsOptional()
    @MaxLength(255, { message: 'Google Click ID deve ter no máximo 255 caracteres' })
    gclid?: string;

    @IsOptional()
    @MaxLength(255, { message: 'Facebook Click ID deve ter no máximo 255 caracteres' })
    fbclid?: string;
}

export class UpdateLeadDto {
    @IsOptional()
    @Length(2, 255, { message: 'Nome deve ter entre 2 e 255 caracteres' })
    name?: string;

    @IsOptional()
    @IsEmail({}, { message: 'Email deve ser válido' })
    email?: string;

    @IsOptional()
    @IsPhoneNumber('BR', { message: 'Telefone deve ser um número brasileiro válido' })
    phone?: string;

    @IsOptional()
    @Length(2, 255, { message: 'Cargo deve ter entre 2 e 255 caracteres' })
    position?: string;

    @IsOptional()
    @IsDateString({}, { message: 'Data de nascimento deve ser uma data válida (YYYY-MM-DD)' })
    @Transform(({ value }) => {
        if (value) {
            const date = new Date(value);
            const today = new Date();
            if (date > today) {
                throw new Error('Data de nascimento não pode ser no futuro');
            }
        }
        return value;
    })
    birthDate?: string;

    @IsOptional()
    @Length(10, 1000, { message: 'Mensagem deve ter entre 10 e 1000 caracteres' })
    message?: string;

    // Campos UTM opcionais para rastreamento de campanhas
    @IsOptional()
    @MaxLength(255, { message: 'UTM Source deve ter no máximo 255 caracteres' })
    utm_source?: string;

    @IsOptional()
    @MaxLength(255, { message: 'UTM Medium deve ter no máximo 255 caracteres' })
    utm_medium?: string;

    @IsOptional()
    @MaxLength(255, { message: 'UTM Campaign deve ter no máximo 255 caracteres' })
    utm_campaign?: string;

    @IsOptional()
    @MaxLength(255, { message: 'UTM Term deve ter no máximo 255 caracteres' })
    utm_term?: string;

    @IsOptional()
    @MaxLength(255, { message: 'UTM Content deve ter no máximo 255 caracteres' })
    utm_content?: string;

    // Tracking IDs opcionais de plataformas de anúncios
    @IsOptional()
    @MaxLength(255, { message: 'Google Click ID deve ter no máximo 255 caracteres' })
    gclid?: string;

    @IsOptional()
    @MaxLength(255, { message: 'Facebook Click ID deve ter no máximo 255 caracteres' })
    fbclid?: string;
}