import type { ILoginRepository } from "@ext/domain";

export class UpdateLoginUseCase {
  constructor(private readonly repo: ILoginRepository) {}

  async execute(id: string, input: { userName?: string; password?: string }) {
    return this.repo.update(id, input);
  }
}
