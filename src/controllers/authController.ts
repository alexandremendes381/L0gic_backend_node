import { Request, Response } from 'express';
import { validate } from 'class-validator';
import { plainToClass } from 'class-transformer';
import { AuthService } from '../services/authService';
import { LoginDto, RegisterDto } from '../dto/authDto';
import { AuthenticatedRequest } from '../middleware/auth';

export class AuthController {
    private authService: AuthService;

    constructor() {
        this.authService = new AuthService();
    }

    /**
     * @swagger
     * /api/auth/register:
     *   post:
     *     summary: Registrar um novo usuário
     *     tags: [Auth]
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             type: object
     *             required:
     *               - name
     *               - email
     *               - password
     *               - phone
     *               - position
     *               - birthDate
     *               - message
     *             properties:
     *               name:
     *                 type: string
     *                 example: "João Silva"
     *               email:
     *                 type: string
     *                 example: "joao.silva@exemplo.com"
     *               password:
     *                 type: string
     *                 example: "123456"
     *                 minLength: 6
     *               phone:
     *                 type: string
     *                 example: "+5511999999999"
     *               position:
     *                 type: string
     *                 example: "Desenvolvedor"
     *               birthDate:
     *                 type: string
     *                 format: date
     *                 example: "1990-01-01"
     *               message:
     *                 type: string
     *                 example: "Olá, gostaria de me cadastrar no sistema"
     *     responses:
     *       201:
     *         description: Usuário registrado com sucesso
     *         content:
     *           application/json:
     *             schema:
     *               type: object
     *               properties:
     *                 success:
     *                   type: boolean
     *                   example: true
     *                 message:
     *                   type: string
     *                   example: "Usuário registrado com sucesso"
     *                 data:
     *                   type: object
     *                   properties:
     *                     user:
     *                       $ref: '#/components/schemas/User'
     *                     token:
     *                       type: string
     *                       example: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
     *       400:
     *         description: Dados inválidos
     *       409:
     *         description: Email já está em uso
     *       500:
     *         description: Erro interno do servidor
     */
    async register(req: Request, res: Response): Promise<void> {
        try {
            const registerDto = plainToClass(RegisterDto, req.body);
            const errors = await validate(registerDto);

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

            const result = await this.authService.register(registerDto);

            res.status(201).json({
                success: true,
                message: 'Usuário registrado com sucesso',
                data: result
            });
        } catch (error) {
            if (error instanceof Error) {
                if (error.message === 'Email já está em uso') {
                    res.status(409).json({
                        success: false,
                        message: error.message
                    });
                    return;
                }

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

    /**
     * @swagger
     * /api/auth/login:
     *   post:
     *     summary: Fazer login
     *     tags: [Auth]
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             type: object
     *             required:
     *               - email
     *               - password
     *             properties:
     *               email:
     *                 type: string
     *                 example: "joao.silva@exemplo.com"
     *               password:
     *                 type: string
     *                 example: "123456"
     *     responses:
     *       200:
     *         description: Login realizado com sucesso
     *         content:
     *           application/json:
     *             schema:
     *               type: object
     *               properties:
     *                 success:
     *                   type: boolean
     *                   example: true
     *                 message:
     *                   type: string
     *                   example: "Login realizado com sucesso"
     *                 data:
     *                   type: object
     *                   properties:
     *                     user:
     *                       $ref: '#/components/schemas/User'
     *                     token:
     *                       type: string
     *                       example: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
     *       400:
     *         description: Dados inválidos
     *       401:
     *         description: Credenciais inválidas
     *       500:
     *         description: Erro interno do servidor
     */
    async login(req: Request, res: Response): Promise<void> {
        try {
            const loginDto = plainToClass(LoginDto, req.body);
            const errors = await validate(loginDto);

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

            const result = await this.authService.login(loginDto);

            res.status(200).json({
                success: true,
                message: 'Login realizado com sucesso',
                data: result
            });
        } catch (error) {
            if (error instanceof Error) {
                if (error.message === 'Credenciais inválidas') {
                    res.status(401).json({
                        success: false,
                        message: error.message
                    });
                    return;
                }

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

    /**
     * @swagger
     * /api/auth/me:
     *   get:
     *     summary: Obter dados do usuário autenticado
     *     tags: [Auth]
     *     security:
     *       - bearerAuth: []
     *     responses:
     *       200:
     *         description: Dados do usuário retornados com sucesso
     *         content:
     *           application/json:
     *             schema:
     *               type: object
     *               properties:
     *                 success:
     *                   type: boolean
     *                   example: true
     *                 message:
     *                   type: string
     *                   example: "Dados do usuário retornados com sucesso"
     *                 data:
     *                   $ref: '#/components/schemas/User'
     *       401:
     *         description: Token não fornecido
     *       403:
     *         description: Token inválido
     *       404:
     *         description: Usuário não encontrado
     *       500:
     *         description: Erro interno do servidor
     */
    async me(req: AuthenticatedRequest, res: Response): Promise<void> {
        try {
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

            res.status(200).json({
                success: true,
                message: 'Dados do usuário retornados com sucesso',
                data: user
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                message: 'Erro interno do servidor'
            });
        }
    }
}