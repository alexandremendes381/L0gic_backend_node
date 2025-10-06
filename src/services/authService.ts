import bcrypt from 'bcryptjs';
import * as jwt from 'jsonwebtoken';
import { Repository } from 'typeorm';
import { AppDataSource } from '../config/database';
import { LoginDto, RegisterDto } from '../dto/authDto';
import { User } from '../entities/User';

export class AuthService {
    private userRepository: Repository<User>;

    constructor() {
        this.userRepository = AppDataSource.getRepository(User);
    }

    async register(registerDto: RegisterDto): Promise<{ user: User, token: string }> {
        try {
            const existingUser = await this.userRepository.findOne({
                where: { email: registerDto.email, isActive: true }
            });
            if (existingUser) {
                throw new Error('Email já está em uso');
            }

            const hashedPassword = await bcrypt.hash(registerDto.password, 10);

            const userData = {
                name: registerDto.name,
                email: registerDto.email,
                password: hashedPassword,
                phone: registerDto.phone,
                position: registerDto.position,
                birthDate: registerDto.birthDate,
                message: registerDto.message,
                role: 'admin',
                isActive: true
            };

            const user = this.userRepository.create(userData);
            const savedUser = await this.userRepository.save(user);

            const token = this.generateToken(savedUser.id);

            return {
                user: savedUser,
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
            const user = await this.userRepository.findOne({
                where: { email: loginDto.email, isActive: true }
            });
            if (!user) {
                throw new Error('Credenciais inválidas');
            }

            const isPasswordValid = await bcrypt.compare(loginDto.password, user.password);
            if (!isPasswordValid) {
                throw new Error('Credenciais inválidas');
            }

            const token = this.generateToken(user.id);

            return {
                user: user,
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
            const user = await this.userRepository.findOne({
                where: { id, isActive: true }
            });
            if (!user) {
                return null;
            }

            return user;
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