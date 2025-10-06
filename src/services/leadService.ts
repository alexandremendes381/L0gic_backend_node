import { validate } from 'class-validator';
import { plainToClass } from 'class-transformer';
import { LeadRepository } from '../repositories/leadRepository';
import { Lead } from '../entities/Lead';
import { CreateLeadDto, UpdateLeadDto } from '../dto/leadDto';

export class LeadService {
  private leadRepository: LeadRepository;

  constructor() {
    this.leadRepository = new LeadRepository();
  }

  async createLead(leadData: CreateLeadDto): Promise<Lead> {
    const leadDto = plainToClass(CreateLeadDto, leadData);
    const errors = await validate(leadDto);

    if (errors.length > 0) {
      const errorMessages = errors.map(error =>
        Object.values(error.constraints || {}).join(', ')
      ).join('; ');
      throw new Error(`Dados inválidos: ${errorMessages}`);
    }

    const existingLead = await this.leadRepository.getLeadByEmail(leadData.email);
    if (existingLead) {
      throw new Error('Email já está em uso');
    }

    return await this.leadRepository.createLead(leadData);
  }

  async getAllLeads(): Promise<Lead[]> {
    return await this.leadRepository.getAllLeads();
  }

  async getLeadById(id: number): Promise<Lead> {
    const lead = await this.leadRepository.getLeadById(id);
    if (!lead) {
      throw new Error('Lead não encontrado');
    }
    return lead;
  }

  async updateLead(id: number, leadData: UpdateLeadDto): Promise<Lead> {
    const leadDto = plainToClass(UpdateLeadDto, leadData);
    const errors = await validate(leadDto);

    if (errors.length > 0) {
      const errorMessages = errors.map(error =>
        Object.values(error.constraints || {}).join(', ')
      ).join('; ');
      throw new Error(`Dados inválidos: ${errorMessages}`);
    }

    if (leadData.email) {
      const existingLead = await this.leadRepository.getLeadByEmail(leadData.email);
      if (existingLead && existingLead.id !== id) {
        throw new Error('Email já está em uso');
      }
    }

    const updatedLead = await this.leadRepository.updateLead(id, leadData);
    if (!updatedLead) {
      throw new Error('Lead não encontrado');
    }
    return updatedLead;
  }

  async deleteLead(id: number): Promise<void> {
    const deleted = await this.leadRepository.deleteLead(id);
    if (!deleted) {
      throw new Error('Lead não encontrado');
    }
  }

  async searchLeads(searchTerm: string): Promise<Lead[]> {
    if (!searchTerm || searchTerm.trim().length === 0) {
      throw new Error('Termo de busca é obrigatório');
    }
    
    return await this.leadRepository.searchLeadsByEmailAndName(searchTerm.trim());
  }
}