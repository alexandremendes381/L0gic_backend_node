import { Request, Response } from 'express';
import { validate } from 'class-validator';
import { plainToClass } from 'class-transformer';
import { NumberConfigService } from '../services/numberConfigService';
import { UpdateNumberConfigDto } from '../dto/numberConfigDto';
import { AuthenticatedRequest } from '../middleware/auth';

export class NumberConfigController {
    private numberConfigService: NumberConfigService;

    constructor() {
        this.numberConfigService = new NumberConfigService();
    }

    async getNumberConfig(req: Request, res: Response): Promise<void> {
        try {
            const config = await this.numberConfigService.getNumberConfig();

            res.status(200).json({
                success: true,
                message: 'Configuração obtida com sucesso',
                data: config
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                message: 'Erro interno do servidor'
            });
        }
    }

    async updateNumberConfig(req: AuthenticatedRequest, res: Response): Promise<void> {
        try {
            const updateDto = plainToClass(UpdateNumberConfigDto, req.body);
            const errors = await validate(updateDto);

            if (errors.length > 0) {
                const validationErrors = errors.map(error =>
                    Object.values(error.constraints || {})
                ).flat();

                res.status(400).json({
                    success: false,
                    message: 'Dados de entrada inválidos',
                    errors: validationErrors
                });
                return;
            }

            const config = await this.numberConfigService.updateNumberConfig(updateDto);

            res.status(200).json({
                success: true,
                message: 'Configuração atualizada com sucesso',
                data: config
            });
        } catch (error) {
            if (error instanceof Error) {
                res.status(400).json({
                    success: false,
                    message: error.message
                });
                return;
            }

            res.status(500).json({
                success: false,
                message: 'Erro interno do servidor'
            });
        }
    }
}