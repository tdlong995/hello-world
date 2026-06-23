import type { User } from '../entities/User'

export interface IUserRepository {
  findById(id: string): Promise<User | null>
  findAll(): Promise<User[]>
  create(data: Omit<User, 'id' | 'createdAt'>): Promise<User>
  update(id: string, data: Partial<User>): Promise<User>
  delete(id: string): Promise<void>
}
