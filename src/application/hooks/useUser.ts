import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { UserRepository } from '@/infrastructure/repositories/UserRepository'
import { GetUserByIdUseCase } from '@/domain/use-cases/GetUserById'

const userRepository = new UserRepository()
const getUserById = new GetUserByIdUseCase(userRepository)

export const userKeys = {
  all: ['users'] as const,
  detail: (id: string) => ['users', id] as const,
}

export function useUser(id: string) {
  return useQuery({
    queryKey: userKeys.detail(id),
    queryFn: () => getUserById.execute(id),
    enabled: Boolean(id),
  })
}

export function useUsers() {
  return useQuery({
    queryKey: userKeys.all,
    queryFn: () => userRepository.findAll(),
  })
}

export function useCreateUser() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (data: { name: string; email: string }) =>
      userRepository.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: userKeys.all })
    },
  })
}
