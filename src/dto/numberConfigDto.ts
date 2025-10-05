import { IsNotEmpty, IsNumber, Min } from 'class-validator';

export class UpdateNumberConfigDto {
    @IsNotEmpty({ message: 'Valor é obrigatório' })
    @IsNumber({}, { message: 'Valor deve ser um número válido' })
    @Min(0, { message: 'Valor deve ser maior ou igual a 0' })
    value!: number;
}