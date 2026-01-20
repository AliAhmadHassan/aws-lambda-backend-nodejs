import type { IRegisterUserRepository } from "@ext/domain";

export class DeleteRegisterUserUseCase {
  constructor(private readonly repo: IRegisterUserRepository) {}

  async execute(id: string) {
    await this.repo.delete(id);
  }
}
