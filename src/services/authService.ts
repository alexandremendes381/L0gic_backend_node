import bcrypt from 'bcryptjs';
import * as jwt from 'jsonwebtoken';
import { Lead } from '../entities/Lead';
import { LeadRepository } from '../repositories/leadRepository';
import { LoginDto, RegisterDto } from '../dto/authDto';

export class AuthService {
    private leadRepository: LeadRepository;

    constructor() {
        this.leadRepository = new LeadRepository();
    }

    async register(registerDto: RegisterDto): Promise<{ lead: Lead, token: string }> {
        try {
            const existingLead = await this.leadRepository.getLeadByEmail(registerDto.email);
            if (existingLead) {
                throw new Error('Email já está em uso');
            }

            const hashedPassword = await bcrypt.hash(registerDto.password, 10);

            const leadData = {
                ...registerDto,
                password: hashedPassword
            };

            const lead = await this.leadRepository.createLead(leadData);

            const token = this.generateToken(lead.id);
            const { password, ...leadWithoutPassword } = lead;

            return {
                lead: leadWithoutPassword as Lead,
                token
            };
        } catch (error) {
            if (error instanceof Error) {
                throw new Error(error.message);
            }
            throw new Error('Erro interno do servidor durante o registro');
        }
    }

    async login(loginDto: LoginDto): Promise<{ lead: Lead, token: string }> {
        try {
            const lead = await this.leadRepository.getLeadByEmail(loginDto.email);
            if (!lead) {
                throw new Error('Credenciais inválidas');
            }

            if (!lead.password) {
                throw new Error('Lead não possui senha definida. Contate o administrador.');
            }

            const isPasswordValid = await bcrypt.compare(loginDto.password, lead.password);
            if (!isPasswordValid) {
                throw new Error('Credenciais inválidas');
            }

            const token = this.generateToken(lead.id);
            const { password, ...leadWithoutPassword } = lead;

            return {
                lead: leadWithoutPassword as Lead,
                token
            };
        } catch (error) {
            if (error instanceof Error) {
                throw new Error(error.message);
            }
            throw new Error('Erro interno do servidor durante o login');
        }
    }

    async getLeadById(id: number): Promise<Lead | null> {
        try {
            const lead = await this.leadRepository.getLeadById(id);
            if (!lead) {
                return null;
            }

            const { password, ...leadWithoutPassword } = lead;
            return leadWithoutPassword as Lead;
        } catch (error) {
            throw new Error('Erro ao buscar lead');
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