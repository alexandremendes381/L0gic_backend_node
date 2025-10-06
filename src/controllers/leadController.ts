import { Request, Response } from 'express';
import { LeadService } from '../services/leadService';
import { CreateLeadDto, UpdateLeadDto } from '../dto/leadDto';

export class LeadController {
  private leadService: LeadService;

  constructor() {
    this.leadService = new LeadService();
  }

  /**
   * @swagger
   * /api/leads:
   *   post:
   *     summary: Criar um novo lead
   *     tags: [Leads]
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             required:
   *               - name
   *               - email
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
   *               phone:
   *                 type: string
   *                 example: "+5511999999999"
   *                 description: "Telefone brasileiro válido (obrigatório)"
   *               position:
   *                 type: string
   *                 example: "Desenvolvedor"
   *                 description: "Cargo (obrigatório, 2-255 caracteres)"
   *               birthDate:
   *                 type: string
   *                 format: date
   *                 example: "1990-05-15"
   *                 description: "Data de nascimento válida no formato YYYY-MM-DD (obrigatório)"
   *               message:
   *                 type: string
   *                 example: "Olá, esta é uma mensagem de teste"
   *                 description: "Mensagem (obrigatório, 10-1000 caracteres)"
   *               utm_source:
   *                 type: string
   *                 example: "google"
   *                 description: "Origem da campanha UTM (opcional, máx 255 caracteres)"
   *               utm_medium:
   *                 type: string
   *                 example: "cpc"
   *                 description: "Meio da campanha UTM (opcional, máx 255 caracteres)"
   *               utm_campaign:
   *                 type: string
   *                 example: "promo_teste"
   *                 description: "Nome da campanha UTM (opcional, máx 255 caracteres)"
   *               utm_term:
   *                 type: string
   *                 example: "desenvolvedor backend"
   *                 description: "Termo da campanha UTM (opcional, máx 255 caracteres)"
   *               utm_content:
   *                 type: string
   *                 example: "banner1"
   *                 description: "Conteúdo da campanha UTM (opcional, máx 255 caracteres)"
   *               gclid:
   *                 type: string
   *                 example: "123456"
   *                 description: "Google Click ID para rastreamento (opcional, máx 255 caracteres)"
   *               fbclid:
   *                 type: string
   *                 example: "654321"
   *                 description: "Facebook Click ID para rastreamento (opcional, máx 255 caracteres)"
   *     responses:
   *       201:
   *         description: Usuário criado com sucesso
   *       400:
   *         description: Dados inválidos
   *       500:
   *         description: Erro interno do servidor
   */
  createLead = async (req: Request, res: Response): Promise<void> => {
    try {
      const leadData: CreateLeadDto = req.body;
      const lead = await this.leadService.createLead(leadData);
      res.status(201).json(lead);
    } catch (error) {
      if (error instanceof Error) {
        res.status(400).json({ error: error.message });
      } else {
        res.status(500).json({ error: 'Erro interno do servidor' });
      }
    }
  };

  /**
   * @swagger
   * /api/leads:
   *   get:
   *     summary: Obter todos os leads
   *     tags: [Leads]
   *     security:
   *       - bearerAuth: []
   *     responses:
   *       200:
   *         description: Lista de usuários
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 type: object
   *                 properties:
   *                   id:
   *                     type: integer
   *                   name:
   *                     type: string
   *                   email:
   *                     type: string
   *                   phone:
   *                     type: string
   *                   position:
   *                     type: string
   *                   birthDate:
   *                     type: string
   *                   message:
   *                     type: string
   *                   utm_source:
   *                     type: string
   *                     nullable: true
   *                   utm_medium:
   *                     type: string
   *                     nullable: true
   *                   utm_campaign:
   *                     type: string
   *                     nullable: true
   *                   utm_term:
   *                     type: string
   *                     nullable: true
   *                   utm_content:
   *                     type: string
   *                     nullable: true
   *                   gclid:
   *                     type: string
   *                     nullable: true
   *                   fbclid:
   *                     type: string
   *                     nullable: true
   *                   createdAt:
   *                     type: string
   *                   updatedAt:
   *                     type: string
   *       500:
   *         description: Erro interno do servidor
   */
  getAllLeads = async (req: Request, res: Response): Promise<void> => {
    try {
      const leads = await this.leadService.getAllLeads();
      res.json(leads);
    } catch (error) {
      res.status(500).json({ error: 'Erro interno do servidor' });
    }
  };

  /**
   * @swagger
   * /api/leads/{id}:
   *   get:
   *     summary: Obter lead por ID
   *     tags: [Leads]
   *     security:
   *       - bearerAuth: []
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: ID do usuário
   *     responses:
   *       200:
   *         description: Usuário encontrado
   *       404:
   *         description: Usuário não encontrado
   *       500:
   *         description: Erro interno do servidor
   */
  getLeadById = async (req: Request, res: Response): Promise<void> => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        res.status(400).json({ error: 'ID de lead inválido' });
        return;
      }

      const lead = await this.leadService.getLeadById(id);
      res.json(lead);
    } catch (error) {
      if (error instanceof Error && error.message === 'Lead não encontrado') {
        res.status(404).json({ error: error.message });
      } else {
        res.status(500).json({ error: 'Erro interno do servidor' });
      }
    }
  };

  /**
   * @swagger
   * /api/leads/{id}:
   *   put:
   *     summary: Atualizar lead
   *     tags: [Leads]
   *     security:
   *       - bearerAuth: []
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: ID do usuário
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             properties:
   *               name:
   *                 type: string
   *                 description: "Nome completo (2-255 caracteres)"
   *               email:
   *                 type: string
   *                 description: "Email válido"
   *               phone:
   *                 type: string
   *                 description: "Telefone brasileiro válido"
   *               position:
   *                 type: string
   *                 description: "Cargo (2-255 caracteres)"
   *               birthDate:
   *                 type: string
   *                 format: date
   *                 description: "Data de nascimento válida (YYYY-MM-DD)"
   *               message:
   *                 type: string
   *                 description: "Mensagem (10-1000 caracteres)"
   *               utm_source:
   *                 type: string
   *                 description: "Origem da campanha UTM (opcional, máx 255 caracteres)"
   *               utm_medium:
   *                 type: string
   *                 description: "Meio da campanha UTM (opcional, máx 255 caracteres)"
   *               utm_campaign:
   *                 type: string
   *                 description: "Nome da campanha UTM (opcional, máx 255 caracteres)"
   *               utm_term:
   *                 type: string
   *                 description: "Termo da campanha UTM (opcional, máx 255 caracteres)"
   *               utm_content:
   *                 type: string
   *                 description: "Conteúdo da campanha UTM (opcional, máx 255 caracteres)"
   *               gclid:
   *                 type: string
   *                 description: "Google Click ID para rastreamento (opcional, máx 255 caracteres)"
   *               fbclid:
   *                 type: string
   *                 description: "Facebook Click ID para rastreamento (opcional, máx 255 caracteres)"
   *     responses:
   *       200:
   *         description: Usuário atualizado com sucesso
   *       400:
   *         description: Dados inválidos
   *       404:
   *         description: Usuário não encontrado
   *       500:
   *         description: Erro interno do servidor
   */
  updateLead = async (req: Request, res: Response): Promise<void> => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        res.status(400).json({ error: 'ID de lead inválido' });
        return;
      }

      const leadData: UpdateLeadDto = req.body;
      const lead = await this.leadService.updateLead(id, leadData);
      res.json(lead);
    } catch (error) {
      if (error instanceof Error) {
        if (error.message === 'Lead não encontrado') {
          res.status(404).json({ error: error.message });
        } else {
          res.status(400).json({ error: error.message });
        }
      } else {
        res.status(500).json({ error: 'Erro interno do servidor' });
      }
    }
  };

  /**
   * @swagger
   * /api/leads/{id}:
   *   delete:
   *     summary: Excluir lead
   *     tags: [Leads]
   *     security:
   *       - bearerAuth: []
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: ID do usuário
   *     responses:
   *       204:
   *         description: Usuário excluído com sucesso
   *       404:
   *         description: Usuário não encontrado
   *       500:
   *         description: Erro interno do servidor
   */
  deleteLead = async (req: Request, res: Response): Promise<void> => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        res.status(400).json({ error: 'ID de lead inválido' });
        return;
      }

      await this.leadService.deleteLead(id);
      res.status(204).send();
    } catch (error) {
      if (error instanceof Error && error.message === 'Lead não encontrado') {
        res.status(404).json({ error: error.message });
      } else {
        res.status(500).json({ error: 'Erro interno do servidor' });
      }
    }
  };

  /**
   * @swagger
   * /api/leads/search:
   *   get:
   *     summary: Buscar leads por email ou nome
   *     tags: [Leads]
   *     security:
   *       - bearerAuth: []
   *     parameters:
   *       - in: query
   *         name: q
   *         required: true
   *         schema:
   *           type: string
   *         description: Termo de busca para filtrar por email ou nome
   *         example: "joão"
   *     responses:
   *       200:
   *         description: Lista de usuários encontrados
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 type: object
   *                 properties:
   *                   id:
   *                     type: integer
   *                   name:
   *                     type: string
   *                   email:
   *                     type: string
   *                   phone:
   *                     type: string
   *                   position:
   *                     type: string
   *                   birthDate:
   *                     type: string
   *                   message:
   *                     type: string
   *                   createdAt:
   *                     type: string
   *                   updatedAt:
   *                     type: string
   *       400:
   *         description: Termo de busca é obrigatório
   *       500:
   *         description: Erro interno do servidor
   */
  searchLeads = async (req: Request, res: Response): Promise<void> => {
    try {
      const searchTerm = req.query.q as string;

      if (!searchTerm) {
        res.status(400).json({ error: 'Parâmetro de busca "q" é obrigatório' });
        return;
      }

      const leads = await this.leadService.searchLeads(searchTerm);
      res.status(200).json(leads);
    } catch (error) {
      if (error instanceof Error) {
        res.status(400).json({ error: error.message });
      } else {
        res.status(500).json({ error: 'Erro interno do servidor' });
      }
    }
  };
}