import type { CostRepositoryCreateInput, ICostRepository } from "@ext/domain";

export class CreateCostUseCase {
  constructor(private readonly repo: ICostRepository) {}

  async execute(input: CostRepositoryCreateInput) {
    const cost = await this.repo.create(input);
    return { id: cost.id };
  }
}
