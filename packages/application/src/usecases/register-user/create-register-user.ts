import type { IRegisterUserRepository, RegisterUserRepositoryCreateInput } from "@ext/domain";

export class CreateRegisterUserUseCase {
  constructor(private readonly repo: IRegisterUserRepository) {}

  async execute(input: RegisterUserRepositoryCreateInput) {
    const registerUser = await this.repo.create(input);
    return { id: registerUser.id };
  }
}
