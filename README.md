# L0gic Backend

## Descrição

API REST desenvolvida em Node.js com TypeScript, utilizando PostgreSQL como banco de dados e documentação automática com Swagger. O sistema oferece funcionalidades de autenticação, gerenciamento de leads e configurações de layout.

## Tecnologias Utilizadas

- **Node.js** - Runtime JavaScript
- **TypeScript** - Linguagem de programação
- **Express.js** - Framework web
- **TypeORM** - ORM para banco de dados
- **PostgreSQL** - Sistema de gerenciamento de banco de dados
- **JWT** - Autenticação via tokens
- **Swagger** - Documentação da API
- **Bcrypt** - Hash de senhas
- **Class Validator** - Validação de dados

## Estrutura do Projeto

```
src/
├── app.ts                 # Arquivo principal da aplicação
├── config/
│   ├── database.ts        # Configuração do banco de dados
│   └── swagger.ts         # Configuração do Swagger
├── controllers/           # Controladores da API
│   ├── authController.ts
│   ├── leadController.ts
│   └── layoutConfigController.ts
├── dto/                   # Data Transfer Objects
├── entities/              # Entidades do banco de dados
│   ├── Lead.ts
│   ├── LayoutConfig.ts
│   └── User.ts
├── middleware/            # Middlewares
│   └── auth.ts
├── repositories/          # Repositórios de dados
├── routes/                # Definição das rotas
├── services/              # Lógica de negócio
└── utils/                 # Utilitários
```

## Funcionalidades

### Autenticação
- Registro de usuários
- Login com JWT
- Middleware de autenticação
- Hash de senhas com bcrypt

### Gerenciamento de Leads
- Criação de leads
- Listagem de leads
- Atualização de leads
- Remoção de leads
- Suporte a parâmetros UTM e tracking

### Configurações de Layout
- Gerenciamento de configurações de interface
- Personalização de layouts

## Pré-requisitos

- Node.js (versão 18 ou superior)
- PostgreSQL
- npm ou yarn

## Instalação

1. Clone o repositório:
```bash
git clone <repository-url>
cd L0gic_backend
```

2. Instale as dependências:
```bash
npm install
```

3. Configure as variáveis de ambiente:
```bash
cp .env.example .env
```

Edite o arquivo `.env` com suas configurações:
```
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=your_password
DB_NAME=logic_backend
JWT_SECRET=your_jwt_secret
NODE_ENV=development
```

4. Execute as migrações do banco de dados:
```bash
npm run migration:run
```
5. Online: `https://l0gic-backend-node.vercel.app/`

## Execução

### Desenvolvimento
```bash
npm run dev
```

### Produção
```bash
npm run build
npm start
```

## Documentação da API

A documentação completa da API está disponível através do Swagger UI quando o servidor estiver executando:

```
http://localhost:3000/api-docs
```

## Endpoints Principais

### Autenticação
- `POST /auth/register` - Registro de usuário
- `POST /auth/login` - Login de usuário

### Leads
- `GET /leads` - Listar leads
- `POST /leads` - Criar lead
- `PUT /leads/:id` - Atualizar lead
- `DELETE /leads/:id` - Remover lead

### Configurações
- `GET /layout-config` - Obter configurações
- `PUT /layout-config` - Atualizar configurações

## Validação de Dados

O projeto utiliza class-validator para validação automática de dados de entrada, garantindo integridade e consistência das informações.

## Segurança

- Senhas são criptografadas usando bcrypt
- Autenticação via JWT tokens
- Middleware de autenticação para rotas protegidas
- Validação de entrada de dados

## Scripts Disponíveis

- `npm run dev` - Executa em modo desenvolvimento com nodemon
- `npm run build` - Compila o TypeScript para JavaScript
- `npm start` - Executa a versão compilada
- `npm test` - Executa os testes
