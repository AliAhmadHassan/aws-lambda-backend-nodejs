import type { ICostRepository } from "@ext/domain";

export class DeleteCostUseCase {
  constructor(private readonly repo: ICostRepository) {}

  async execute(id: string) {
    await this.repo.delete(id);
  }
}
