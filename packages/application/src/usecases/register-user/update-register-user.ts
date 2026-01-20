import type { IRegisterUserRepository, RegisterUserRepositoryCreateInput } from "@ext/domain";

export class UpdateRegisterUserUseCase {
  constructor(private readonly repo: IRegisterUserRepository) {}

  async execute(id: string, input: Partial<RegisterUserRepositoryCreateInput>) {
    return this.repo.update(id, input);
  }
}
