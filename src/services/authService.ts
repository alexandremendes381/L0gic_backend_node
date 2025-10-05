import bcrypt from 'bcryptjs';
import * as jwt from 'jsonwebtoken';
import { User } from '../entities/User';
import { UserRepository } from '../repositories/userRepository';
import { LoginDto, RegisterDto } from '../dto/authDto';

export class AuthService {
    private userRepository: UserRepository;

    constructor() {
        this.userRepository = new UserRepository();
    }

    async register(registerDto: RegisterDto): Promise<{ user: User, token: string }> {
        try {
            const existingUser = await this.userRepository.getUserByEmail(registerDto.email);
            if (existingUser) {
                throw new Error('Email já está em uso');
            }

            const hashedPassword = await bcrypt.hash(registerDto.password, 10);

            const userData = {
                ...registerDto,
                password: hashedPassword
            };

            const user = await this.userRepository.createUser(userData);

            const token = this.generateToken(user.id);
            const { password, ...userWithoutPassword } = user;

            return {
                user: userWithoutPassword as User,
                token
            };
        } catch (error) {
            if (error instanceof Error) {
                throw new Error(error.message);
            }
            throw new Error('Erro interno do servidor durante o registro');
        }
    }

    async login(loginDto: LoginDto): Promise<{ user: User, token: string }> {
        try {
            const user = await this.userRepository.getUserByEmail(loginDto.email);
            if (!user) {
                throw new Error('Credenciais inválidas');
            }

            if (!user.password) {
                throw new Error('Usuário não possui senha definida. Contate o administrador.');
            }

            const isPasswordValid = await bcrypt.compare(loginDto.password, user.password);
            if (!isPasswordValid) {
                throw new Error('Credenciais inválidas');
            }

            const token = this.generateToken(user.id);
            const { password, ...userWithoutPassword } = user;

            return {
                user: userWithoutPassword as User,
                token
            };
        } catch (error) {
            if (error instanceof Error) {
                throw new Error(error.message);
            }
            throw new Error('Erro interno do servidor durante o login');
        }
    }

    async getUserById(id: number): Promise<User | null> {
        try {
            const user = await this.userRepository.getUserById(id);
            if (!user) {
                return null;
            }

            const { password, ...userWithoutPassword } = user;
            return userWithoutPassword as User;
        } catch (error) {
            throw new Error('Erro ao buscar usuário');
        }
    }

    private generateToken(userId: number): string {
        const jwtSecret = process.env.JWT_SECRET;
        if (!jwtSecret) {
            throw new Error('JWT_SECRET não está configurado');
        }

        const expiresIn = process.env.JWT_EXPIRES_IN || '24h';

        return jwt.sign(
            { userId },
            jwtSecret,
            { expiresIn } as jwt.SignOptions
        );
    }
}