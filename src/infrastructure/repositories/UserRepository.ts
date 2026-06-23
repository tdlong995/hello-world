import type { User } from '@/domain/entities/User'
import type { IUserRepository } from '@/domain/repositories/IUserRepository'
import { apiClient } from '../config/apiClient'

export class UserRepository implements IUserRepository {
  async findById(id: string): Promise<User | null> {
    return apiClient.get<User>(`/users/${id}`)
  }

  async findAll(): Promise<User[]> {
    return apiClient.get<User[]>('/users')
  }

  async create(data: Omit<User, 'id' | 'createdAt'>): Promise<User> {
    return apiClient.post<User>('/users', data)
  }

  async update(id: string, data: Partial<User>): Promise<User> {
    return apiClient.put<User>(`/users/${id}`, data)
  }

  async delete(id: string): Promise<void> {
    return apiClient.delete(`/users/${id}`)
  }
}
