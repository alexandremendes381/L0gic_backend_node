import { IsEmail, IsNotEmpty, Length } from 'class-validator';

export class LoginDto {
    @IsEmail({}, { message: 'Email deve ser válido' })
    @IsNotEmpty({ message: 'Email é obrigatório' })
    email!: string;

    @IsNotEmpty({ message: 'Senha é obrigatória' })
    @Length(6, 255, { message: 'Senha deve ter no mínimo 6 caracteres' })
    password!: string;
}

export class RegisterDto {
    @IsNotEmpty({ message: 'Nome é obrigatório' })
    @Length(2, 255, { message: 'Nome deve ter entre 2 e 255 caracteres' })
    name!: string;

    @IsEmail({}, { message: 'Email deve ser válido' })
    @IsNotEmpty({ message: 'Email é obrigatório' })
    email!: string;

    @IsNotEmpty({ message: 'Senha é obrigatória' })
    @Length(6, 255, { message: 'Senha deve ter no mínimo 6 caracteres' })
    password!: string;

    @IsNotEmpty({ message: 'Telefone é obrigatório' })
    phone!: string;

    @IsNotEmpty({ message: 'Cargo é obrigatório' })
    @Length(2, 255, { message: 'Cargo deve ter entre 2 e 255 caracteres' })
    position!: string;

    @IsNotEmpty({ message: 'Data de nascimento é obrigatória' })
    birthDate!: string;

    @IsNotEmpty({ message: 'Mensagem é obrigatória' })
    @Length(10, 1000, { message: 'Mensagem deve ter entre 10 e 1000 caracteres' })
    message!: string;
}