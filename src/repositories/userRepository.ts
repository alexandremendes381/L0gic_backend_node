import { Repository } from 'typeorm';
import { AppDataSource } from '../config/database';
import { User } from '../entities/User';

export class UserRepository {
  private repository: Repository<User>;

  constructor() {
    this.repository = AppDataSource.getRepository(User);
  }

  async createUser(userData: Partial<User>): Promise<User> {
    const user = this.repository.create(userData);
    return await this.repository.save(user);
  }

  async getUserByEmail(email: string): Promise<User | null> {
    return await this.repository.findOne({
      where: { email, isActive: true },
    });
  }

  async getUserById(id: number): Promise<User | null> {
    return await this.repository.findOne({
      where: { id, isActive: true },
    });
  }
}