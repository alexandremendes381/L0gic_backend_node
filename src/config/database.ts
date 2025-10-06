import 'reflect-metadata';
import { DataSource } from 'typeorm';
import { Lead } from '../entities/Lead';
import { LayoutConfig } from '../entities/LayoutConfig';
import { User } from '../entities/User';

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '5432'),
  username: process.env.DB_USERNAME || 'postgres',
  password: process.env.DB_PASSWORD || 'password',
  database: process.env.DB_NAME || 'logic_backend',
  synchronize: process.env.NODE_ENV !== 'production',
  logging: process.env.NODE_ENV === 'development',
  entities: [Lead, LayoutConfig, User],
  migrations: ['src/migrations/**/*.ts'],
  subscribers: ['src/subscribers/**/*.ts'],
});

export const initializeDatabase = async (): Promise<void> => {
  try {
    console.log('🔄 Conectando ao PostgreSQL...');
    await AppDataSource.initialize();
    console.log('✅ PostgreSQL conectado com sucesso!');
  } catch (error) {
    console.error('❌ Erro ao conectar com PostgreSQL:', error);
    throw error;
  }
};