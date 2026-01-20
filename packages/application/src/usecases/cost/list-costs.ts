import type { ICostRepository } from "@ext/domain";
import { CostDto } from "../../dtos/cost.dto.js";

export class ListCostsUseCase {
  constructor(private readonly repo: ICostRepository) {}

  async execute(take?: number, skip?: number) {
    const costs = await this.repo.list(take, skip);
    return costs.map(CostDto.from);
  }
}
