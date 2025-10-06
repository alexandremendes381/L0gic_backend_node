import swaggerJsdoc from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express';
import { Express } from 'express';

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Logic Backend API',
      version: '1.0.0',
      description: 'API REST para gerenciamento de leads com Node.js, TypeScript, TypeORM e PostgreSQL. Inclui validações robustas para email, telefone brasileiro e datas.',
      contact: {
        name: 'API Support',
        email: 'support@exemplo.com',
      },
    },
    servers: [
      {
        url: 'http://localhost:3001',
        description: 'Servidor de desenvolvimento',
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
          description: 'Token JWT obtido no endpoint de login'
        }
      },
      schemas: {
        Lead: {
          type: 'object',
          required: ['name', 'email', 'phone', 'position', 'birthDate', 'message'],
          properties: {
            id: {
              type: 'integer',
              description: 'ID auto-gerado do lead',
            },
            name: {
              type: 'string',
              minLength: 2,
              maxLength: 255,
              description: 'Nome completo do lead (obrigatório, 2-255 caracteres)',
              example: 'João Silva',
            },
            email: {
              type: 'string',
              format: 'email',
              description: 'Email válido do lead (obrigatório, único)',
              example: 'joao.silva@exemplo.com',
            },
            phone: {
              type: 'string',
              pattern: '^\\+55\\d{2}9?\\d{8}$',
              description: 'Telefone brasileiro válido (obrigatório)',
              example: '+5511999999999',
            },
            position: {
              type: 'string',
              minLength: 2,
              maxLength: 255,
              description: 'Cargo/posição do lead (obrigatório, 2-255 caracteres)',
              example: 'Desenvolvedor',
            },
            birthDate: {
              type: 'string',
              format: 'date',
              pattern: '^\\d{4}-\\d{2}-\\d{2}$',
              description: 'Data de nascimento válida no formato YYYY-MM-DD (obrigatório, não pode ser futura)',
              example: '1990-05-15',
            },
            message: {
              type: 'string',
              minLength: 10,
              maxLength: 1000,
              description: 'Mensagem do lead (obrigatório, 10-1000 caracteres)',
              example: 'Olá, esta é uma mensagem de teste com mais de 10 caracteres.',
            },
            utm_source: {
              type: 'string',
              maxLength: 255,
              description: 'Fonte do tráfego UTM (opcional)',
              example: 'google',
            },
            utm_medium: {
              type: 'string',
              maxLength: 255,
              description: 'Meio do tráfego UTM (opcional)',
              example: 'cpc',
            },
            utm_campaign: {
              type: 'string',
              maxLength: 255,
              description: 'Campanha UTM (opcional)',
              example: 'campanha_natal',
            },
            utm_term: {
              type: 'string',
              maxLength: 255,
              description: 'Termo UTM (opcional)',
              example: 'desenvolvimento web',
            },
            utm_content: {
              type: 'string',
              maxLength: 255,
              description: 'Conteúdo UTM (opcional)',
              example: 'banner_principal',
            },
            gclid: {
              type: 'string',
              maxLength: 255,
              description: 'Google Click ID (opcional)',
              example: 'CjwKCAiA...',
            },
            fbclid: {
              type: 'string',
              maxLength: 255,
              description: 'Facebook Click ID (opcional)',
              example: 'IwAR0...',
            },
            createdAt: {
              type: 'string',
              format: 'date-time',
              description: 'Data e hora de criação do lead',
            },
            updatedAt: {
              type: 'string',
              format: 'date-time',
              description: 'Data e hora da última atualização do lead',
            },
          },
          example: {
            id: 1,
            name: 'João Silva',
            email: 'joao.silva@exemplo.com',
            phone: '+5511999999999',
            position: 'Desenvolvedor',
            birthDate: '1990-05-15',
            message: 'Olá, esta é uma mensagem de teste com mais de 10 caracteres.',
            utm_source: 'google',
            utm_medium: 'cpc',
            utm_campaign: 'campanha_natal',
            utm_term: 'desenvolvimento web',
            utm_content: 'banner_principal',
            gclid: 'CjwKCAiA...',
            fbclid: 'IwAR0...',
            createdAt: '2025-01-02T10:00:00.000Z',
            updatedAt: '2025-01-02T10:00:00.000Z',
          },
        },
        CreateLead: {
          type: 'object',
          required: ['name', 'email', 'phone', 'position', 'birthDate', 'message'],
          properties: {
            name: {
              type: 'string',
              minLength: 2,
              maxLength: 255,
              description: 'Nome completo (obrigatório, 2-255 caracteres)',
              example: 'João Silva',
            },
            email: {
              type: 'string',
              format: 'email',
              description: 'Email válido (obrigatório, único)',
              example: 'joao.silva@exemplo.com',
            },
            phone: {
              type: 'string',
              pattern: '^\\+55\\d{2}9?\\d{8}$',
              description: 'Telefone brasileiro válido (obrigatório)',
              example: '+5511999999999',
            },
            position: {
              type: 'string',
              minLength: 2,
              maxLength: 255,
              description: 'Cargo/posição (obrigatório, 2-255 caracteres)',
              example: 'Desenvolvedor',
            },
            birthDate: {
              type: 'string',
              format: 'date',
              pattern: '^\\d{4}-\\d{2}-\\d{2}$',
              description: 'Data de nascimento válida no formato YYYY-MM-DD (obrigatório, não pode ser futura)',
              example: '1990-05-15',
            },
            message: {
              type: 'string',
              minLength: 10,
              maxLength: 1000,
              description: 'Mensagem (obrigatório, 10-1000 caracteres)',
              example: 'Olá, esta é uma mensagem de teste com mais de 10 caracteres.',
            },
            utm_source: {
              type: 'string',
              maxLength: 255,
              description: 'Fonte do tráfego UTM (opcional)',
              example: 'google',
            },
            utm_medium: {
              type: 'string',
              maxLength: 255,
              description: 'Meio do tráfego UTM (opcional)',
              example: 'cpc',
            },
            utm_campaign: {
              type: 'string',
              maxLength: 255,
              description: 'Campanha UTM (opcional)',
              example: 'campanha_natal',
            },
            utm_term: {
              type: 'string',
              maxLength: 255,
              description: 'Termo UTM (opcional)',
              example: 'desenvolvimento web',
            },
            utm_content: {
              type: 'string',
              maxLength: 255,
              description: 'Conteúdo UTM (opcional)',
              example: 'banner_principal',
            },
            gclid: {
              type: 'string',
              maxLength: 255,
              description: 'Google Click ID (opcional)',
              example: 'CjwKCAiA...',
            },
            fbclid: {
              type: 'string',
              maxLength: 255,
              description: 'Facebook Click ID (opcional)',
              example: 'IwAR0...',
            },
          },
          example: {
            name: 'João Silva',
            email: 'joao.silva@exemplo.com',
            phone: '+5511999999999',
            position: 'Desenvolvedor',
            birthDate: '1990-05-15',
            message: 'Olá, esta é uma mensagem de teste com mais de 10 caracteres.',
            utm_source: 'google',
            utm_medium: 'cpc',
            utm_campaign: 'campanha_natal',
            utm_term: 'desenvolvimento web',
            utm_content: 'banner_principal',
            gclid: 'CjwKCAiA...',
            fbclid: 'IwAR0...',
          },
        },
        UpdateLead: {
          type: 'object',
          properties: {
            name: {
              type: 'string',
              minLength: 2,
              maxLength: 255,
              description: 'Nome completo (2-255 caracteres)',
              example: 'João Silva',
            },
            email: {
              type: 'string',
              format: 'email',
              description: 'Email válido',
              example: 'joao.silva@exemplo.com',
            },
            phone: {
              type: 'string',
              pattern: '^\\+55\\d{2}9?\\d{8}$',
              description: 'Telefone brasileiro válido',
              example: '+5511999999999',
            },
            position: {
              type: 'string',
              minLength: 2,
              maxLength: 255,
              description: 'Cargo/posição (2-255 caracteres)',
              example: 'Desenvolvedor',
            },
            birthDate: {
              type: 'string',
              format: 'date',
              pattern: '^\\d{4}-\\d{2}-\\d{2}$',
              description: 'Data de nascimento válida no formato YYYY-MM-DD (não pode ser futura)',
              example: '1990-05-15',
            },
            message: {
              type: 'string',
              minLength: 10,
              maxLength: 1000,
              description: 'Mensagem (10-1000 caracteres)',
              example: 'Olá, esta é uma mensagem de teste com mais de 10 caracteres.',
            },
            utm_source: {
              type: 'string',
              maxLength: 255,
              description: 'Fonte do tráfego UTM (opcional)',
              example: 'google',
            },
            utm_medium: {
              type: 'string',
              maxLength: 255,
              description: 'Meio do tráfego UTM (opcional)',
              example: 'cpc',
            },
            utm_campaign: {
              type: 'string',
              maxLength: 255,
              description: 'Campanha UTM (opcional)',
              example: 'campanha_natal',
            },
            utm_term: {
              type: 'string',
              maxLength: 255,
              description: 'Termo UTM (opcional)',
              example: 'desenvolvimento web',
            },
            utm_content: {
              type: 'string',
              maxLength: 255,
              description: 'Conteúdo UTM (opcional)',
              example: 'banner_principal',
            },
            gclid: {
              type: 'string',
              maxLength: 255,
              description: 'Google Click ID (opcional)',
              example: 'CjwKCAiA...',
            },
            fbclid: {
              type: 'string',
              maxLength: 255,
              description: 'Facebook Click ID (opcional)',
              example: 'IwAR0...',
            },
          },
          example: {
            name: 'João Santos',
            position: 'Desenvolvedor Sênior',
          },
        },
        Error: {
          type: 'object',
          properties: {
            error: {
              type: 'string',
              description: 'Mensagem de erro',
            },
          },
          example: {
            error: 'Lead não encontrado',
          },
        },
      },
    },
    tags: [
      {
        name: 'Auth',
        description: 'Endpoints para autenticação e autorização',
      },
      {
        name: 'Leads',
        description: 'Endpoints para gerenciamento de leads',
      },
      {
        name: 'LayoutConfig',
        description: 'Endpoints para configuração de layout',
      },
    ],
  },
  apis: ['./src/controllers/*.ts'],
};

const specs = swaggerJsdoc(options);

export const setupSwagger = (app: Express): void => {
  app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(specs, {
    explorer: true,
    customCss: '.swagger-ui .topbar { display: none }',
    customSiteTitle: 'Logic Backend API Documentation',
  }));

  app.get('/api-docs.json', (req, res) => {
    res.setHeader('Content-Type', 'application/json');
    res.send(specs);
  });
};