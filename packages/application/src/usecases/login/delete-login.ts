import type { ILoginRepository } from "@ext/domain";

export class DeleteLoginUseCase {
  constructor(private readonly repo: ILoginRepository) {}

  async execute(id: string) {
    await this.repo.delete(id);
  }
}
