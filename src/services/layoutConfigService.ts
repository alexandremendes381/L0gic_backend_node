import { LayoutConfig } from '../entities/LayoutConfig';
import { LayoutConfigRepository } from '../repositories/layoutConfigRepository';
import { UpdateLayoutConfigDto } from '../dto/layoutConfigDto';

export class LayoutConfigService {
    private layoutConfigRepository: LayoutConfigRepository;

    constructor() {
        this.layoutConfigRepository = new LayoutConfigRepository();
    }

    async getLayoutConfig(): Promise<LayoutConfig> {
        try {
            const config = await this.layoutConfigRepository.initializeIfNotExists();
            return config;
        } catch (error) {
            throw new Error('Erro ao buscar configuração de layout');
        }
    }

    async updateLayoutConfig(data: UpdateLayoutConfigDto, userName: string): Promise<LayoutConfig> {
        try {
            const currentConfig = await this.layoutConfigRepository.initializeIfNotExists();
            
            const updatedConfig = await this.layoutConfigRepository.updateLayoutConfig(currentConfig.id, data, userName);
            
            if (!updatedConfig) {
                throw new Error('Erro ao atualizar configuração de layout');
            }

            return updatedConfig;
        } catch (error) {
            if (error instanceof Error) {
                throw new Error(error.message);
            }
            throw new Error('Erro interno do servidor durante atualização');
        }
    }
}