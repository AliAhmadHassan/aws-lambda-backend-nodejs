import type { ILoginRepository } from "@ext/domain";

export class CreateLoginUseCase {
  constructor(private readonly repo: ILoginRepository) {}

  async execute(input: { userName: string; password: string }) {
    const login = await this.repo.create(input);
    return { id: login.id };
  }
}
