import type { User } from '../entities/User'
import type { IUserRepository } from '../repositories/IUserRepository'

export class GetUserByIdUseCase {
  constructor(private readonly userRepository: IUserRepository) {}

  async execute(id: string): Promise<User | null> {
    return this.userRepository.findById(id)
  }
}
