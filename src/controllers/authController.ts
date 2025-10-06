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
     *     summary: Registrar um novo administrador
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
     *                 description: "Nome completo (obrigatório, 2-255 caracteres)"
     *               email:
     *                 type: string
     *                 example: "joao.silva@exemplo.com"
     *                 description: "Email válido (obrigatório)"
     *               password:
     *                 type: string
     *                 example: "minhasenha123"
     *                 description: "Senha (obrigatório, mínimo 6 caracteres)"
     *               phone:
     *                 type: string
     *                 example: "+5511999999999"
     *                 description: "Telefone (obrigatório)"
     *               position:
     *                 type: string
     *                 example: "Desenvolvedor"
     *                 description: "Cargo (obrigatório, 2-255 caracteres)"
     *               birthDate:
     *                 type: string
     *                 format: date
     *                 example: "1990-05-15"
     *                 description: "Data de nascimento (obrigatório, formato YYYY-MM-DD)"
     *               message:
     *                 type: string
     *                 example: "Olá, esta é uma mensagem de teste"
     *                 description: "Mensagem (obrigatório, 10-1000 caracteres)"
     *     responses:
     *       201:
     *         description: Lead registrado com sucesso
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
     *                   example: "Administrador registrado com sucesso"
     *                 data:
     *                   type: object
     *                   properties:
     *                     lead:
     *                       type: object
     *                     token:
     *                       type: string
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
                message: 'Administrador registrado com sucesso',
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
     *                 format: email
     *                 example: "joao.silva@exemplo.com"
     *                 description: "Email válido (obrigatório)"
     *               password:
     *                 type: string
     *                 example: "minhasenha123"
     *                 description: "Senha (obrigatório, mínimo 6 caracteres)"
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
     *                     lead:
     *                       type: object
     *                       description: "Dados do lead (sem senha)"
     *                     token:
     *                       type: string
     *                       example: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
     *                       description: "Token JWT para autenticação"
     *       400:
     *         description: Dados inválidos ou credenciais incorretas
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
     *     summary: Obter dados do administrador autenticado
     *     tags: [Auth]
     *     security:
     *       - bearerAuth: []
     *     responses:
     *       200:
     *         description: Dados do administrador retornados com sucesso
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
     *                   example: "Dados do administrador retornados com sucesso"
     *                 data:
     *                   type: object
     *                   properties:
     *                     id:
     *                       type: integer
     *                       example: 1
     *                     name:
     *                       type: string
     *                       example: "João Silva"
     *                     email:
     *                       type: string
     *                       example: "joao@exemplo.com"
     *                     phone:
     *                       type: string
     *                       example: "(11) 99999-9999"
     *                     position:
     *                       type: string
     *                       example: "Desenvolvedor"
     *                     birthDate:
     *                       type: string
     *                       format: date
     *                       example: "1990-01-15"
     *                     message:
     *                       type: string
     *                       example: "Interessado em seus serviços"
     *                     utm_source:
     *                       type: string
     *                       example: "google"
     *                     utm_medium:
     *                       type: string
     *                       example: "cpc"
     *                     utm_campaign:
     *                       type: string
     *                       example: "campanha_natal"
     *                     utm_term:
     *                       type: string
     *                       example: "desenvolvimento web"
     *                     utm_content:
     *                       type: string
     *                       example: "banner_principal"
     *                     gclid:
     *                       type: string
     *                       example: "CjwKCAiA..."
     *                     fbclid:
     *                       type: string
     *                       example: "IwAR0..."
     *                     createdAt:
     *                       type: string
     *                       format: date-time
     *                       example: "2024-01-15T10:30:00Z"
     *                     updatedAt:
     *                       type: string
     *                       format: date-time
     *                       example: "2024-01-15T10:30:00Z"
     *       401:
     *         description: Token não fornecido ou inválido
     *         content:
     *           application/json:
     *             schema:
     *               type: object
     *               properties:
     *                 success:
     *                   type: boolean
     *                   example: false
     *                 message:
     *                   type: string
     *                   example: "Token de autorização não fornecido"
     *       404:
     *         description: Administrador não encontrado
     *         content:
     *           application/json:
     *             schema:
     *               type: object
     *               properties:
     *                 success:
     *                   type: boolean
     *                   example: false
     *                 message:
     *                   type: string
     *                   example: "Administrador não encontrado"
     *       500:
     *         description: Erro interno do servidor
     *         content:
     *           application/json:
     *             schema:
     *               type: object
     *               properties:
     *                 success:
     *                   type: boolean
     *                   example: false
     *                 message:
     *                   type: string
     *                   example: "Erro interno do servidor"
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