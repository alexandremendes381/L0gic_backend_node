import { NumberConfig } from '../entities/NumberConfig';
import { NumberConfigRepository } from '../repositories/numberConfigRepository';
import { UpdateNumberConfigDto } from '../dto/numberConfigDto';

export class NumberConfigService {
    private numberConfigRepository: NumberConfigRepository;

    constructor() {
        this.numberConfigRepository = new NumberConfigRepository();
    }

    async getNumberConfig(): Promise<NumberConfig> {
        try {
            const config = await this.numberConfigRepository.initializeIfNotExists();
            return config;
        } catch (error) {
            throw new Error('Erro ao buscar configuração numérica');
        }
    }

    async updateNumberConfig(data: UpdateNumberConfigDto): Promise<NumberConfig> {
        try {
            const currentConfig = await this.numberConfigRepository.initializeIfNotExists();
            
            const updatedConfig = await this.numberConfigRepository.updateNumberConfig(currentConfig.id, data);
            
            if (!updatedConfig) {
                throw new Error('Erro ao atualizar configuração numérica');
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