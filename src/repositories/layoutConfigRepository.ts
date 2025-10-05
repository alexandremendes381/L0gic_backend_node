import { Repository } from 'typeorm';
import { AppDataSource } from '../config/database';
import { LayoutConfig } from '../entities/LayoutConfig';
import { UpdateLayoutConfigDto } from '../dto/layoutConfigDto';

export class LayoutConfigRepository {
  private repository: Repository<LayoutConfig>;

  constructor() {
    this.repository = AppDataSource.getRepository(LayoutConfig);
  }

  async getLayoutConfig(): Promise<LayoutConfig | null> {
    return await this.repository.findOne({
      where: {},
      order: { id: 'ASC' }
    });
  }

  async updateLayoutConfig(id: number, data: UpdateLayoutConfigDto, userName: string): Promise<LayoutConfig | null> {
    const config = await this.repository.findOne({
      where: { id }
    });
    
    if (!config) {
      return null;
    }

    Object.assign(config, data, { lastUpdatedBy: userName });
    return await this.repository.save(config);
  }

  async initializeIfNotExists(): Promise<LayoutConfig> {
    const existing = await this.getLayoutConfig();
    
    if (!existing) {
      const newConfig = this.repository.create({ 
        value: 0,
        lastUpdatedBy: 'Sistema'
      });
      return await this.repository.save(newConfig);
    }
    
    return existing;
  }
}