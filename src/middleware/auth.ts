import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

interface AuthenticatedRequest extends Request {
    userId?: number;
}

export const authenticateToken = (req: AuthenticatedRequest, res: Response, next: NextFunction): void => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

    if (!token) {
        res.status(401).json({
            error: 'Token de acesso requerido',
            message: 'Forneça um token de autorização válido'
        });
        return;
    }

    const jwtSecret = process.env.JWT_SECRET;
    if (!jwtSecret) {
        res.status(500).json({
            error: 'Configuração do servidor inválida',
            message: 'JWT_SECRET não está configurado'
        });
        return;
    }

    jwt.verify(token, jwtSecret, (err: any, decoded: any) => {
        if (err) {
            res.status(403).json({
                error: 'Token inválido',
                message: 'O token fornecido é inválido ou expirou'
            });
            return;
        }

        req.userId = decoded.userId;
        next();
    });
};

export { AuthenticatedRequest };