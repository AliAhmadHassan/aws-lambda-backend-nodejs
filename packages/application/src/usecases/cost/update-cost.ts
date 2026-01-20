import type { CostRepositoryCreateInput, ICostRepository } from "@ext/domain";

export class UpdateCostUseCase {
  constructor(private readonly repo: ICostRepository) {}

  async execute(id: string, input: Partial<CostRepositoryCreateInput>) {
    return this.repo.update(id, input);
  }
}
