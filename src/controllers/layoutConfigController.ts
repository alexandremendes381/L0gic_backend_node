import { Request, Response } from 'express';
import { validate } from 'class-validator';
import { plainToClass } from 'class-transformer';
import { LayoutConfigService } from '../services/layoutConfigService';
import { AuthService } from '../services/authService';
import { UpdateLayoutConfigDto } from '../dto/layoutConfigDto';
import { AuthenticatedRequest } from '../middleware/auth';

export class LayoutConfigController {
    private layoutConfigService: LayoutConfigService;
    private authService: AuthService;

    constructor() {
        this.layoutConfigService = new LayoutConfigService();
        this.authService = new AuthService();
    }

    /**
     * @swagger
     * /api/layout-config:
     *   get:
     *     summary: Obter configuração de layout
     *     tags: [LayoutConfig]
     *     responses:
     *       200:
     *         description: Configuração de layout obtida com sucesso
     */
    async getLayoutConfig(req: Request, res: Response): Promise<void> {
        try {
            const config = await this.layoutConfigService.getLayoutConfig();

            res.status(200).json({
                success: true,
                message: 'Configuração de layout obtida com sucesso',
                data: config
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                message: 'Erro interno do servidor'
            });
        }
    }

    /**
     * @swagger
     * /api/layout-config:
     *   patch:
     *     summary: Atualizar configuração de layout
     *     tags: [LayoutConfig]
     *     security:
     *       - bearerAuth: []
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             type: object
     *             properties:
     *               value:
     *                 type: number
     *                 example: 42
     *     responses:
     *       200:
     *         description: Configuração de layout atualizada com sucesso
     */
    async updateLayoutConfig(req: AuthenticatedRequest, res: Response): Promise<void> {
        try {
            const updateDto = plainToClass(UpdateLayoutConfigDto, req.body);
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

            const userId = req.userId;
            if (!userId) {
                res.status(401).json({
                    success: false,
                    message: 'Token de autorização não fornecido'
                });
                return;
            }

            const user = await this.authService.getUserById(userId);
            if (!user) {
                res.status(404).json({
                    success: false,
                    message: 'Usuário não encontrado'
                });
                return;
            }

            const config = await this.layoutConfigService.updateLayoutConfig(updateDto, user.name);

            res.status(200).json({
                success: true,
                message: 'Configuração de layout atualizada com sucesso',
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