import { Repository } from 'typeorm';
import { AppDataSource } from '../config/database';
import { NumberConfig } from '../entities/NumberConfig';
import { UpdateNumberConfigDto } from '../dto/numberConfigDto';

export class NumberConfigRepository {
  private repository: Repository<NumberConfig>;

  constructor() {
    this.repository = AppDataSource.getRepository(NumberConfig);
  }

  async getNumberConfig(): Promise<NumberConfig | null> {
    return await this.repository.findOne({
      where: {},
      order: { id: 'ASC' }
    });
  }

  async updateNumberConfig(id: number, data: UpdateNumberConfigDto): Promise<NumberConfig | null> {
    const config = await this.repository.findOne({
      where: { id }
    });
    
    if (!config) {
      return null;
    }

    Object.assign(config, data);
    return await this.repository.save(config);
  }

  async initializeIfNotExists(): Promise<NumberConfig> {
    const existing = await this.getNumberConfig();
    
    if (!existing) {
      const newConfig = this.repository.create({ value: 0 });
      return await this.repository.save(newConfig);
    }
    
    return existing;
  }
}