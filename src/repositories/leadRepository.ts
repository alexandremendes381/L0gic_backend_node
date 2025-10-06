import { Repository } from 'typeorm';
import { AppDataSource } from '../config/database';
import { Lead } from '../entities/Lead';
import { CreateLeadDto, UpdateLeadDto } from '../dto/leadDto';

export class LeadRepository {
  private repository: Repository<Lead>;

  constructor() {
    this.repository = AppDataSource.getRepository(Lead);
  }

  async createLead(leadData: CreateLeadDto): Promise<Lead> {
    const lead = this.repository.create(leadData);
    return await this.repository.save(lead);
  }

  async getAllLeads(): Promise<Lead[]> {
    return await this.repository.find({
      order: { createdAt: 'DESC' },
    });
  }

  async getLeadById(id: number): Promise<Lead | null> {
    return await this.repository.findOne({
      where: { id },
    });
  }

  async updateLead(id: number, leadData: UpdateLeadDto): Promise<Lead | null> {
    const lead = await this.getLeadById(id);
    if (!lead) {
      return null;
    }

    Object.assign(lead, leadData);
    return await this.repository.save(lead);
  }

  async deleteLead(id: number): Promise<boolean> {
    const result = await this.repository.delete(id);
    return (result.affected ?? 0) > 0;
  }

  async getLeadByEmail(email: string): Promise<Lead | null> {
    return await this.repository.findOne({
      where: { email },
    });
  }

  async searchLeadsByEmailAndName(searchTerm: string): Promise<Lead[]> {
    return await this.repository
      .createQueryBuilder('lead')
      .where('lead.email LIKE :searchTerm', { searchTerm: `%${searchTerm}%` })
      .orWhere('lead.name LIKE :searchTerm', { searchTerm: `%${searchTerm}%` })
      .orderBy('lead.createdAt', 'DESC')
      .getMany();
  }
}