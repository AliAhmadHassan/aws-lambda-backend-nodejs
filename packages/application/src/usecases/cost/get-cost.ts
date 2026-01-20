import type { ICostRepository } from "@ext/domain";
import { CostDto } from "../../dtos/cost.dto.js";

export class GetCostUseCase {
  constructor(private readonly repo: ICostRepository) {}

  async execute(id: string) {
    const cost = await this.repo.getById(id);
    if (!cost) return null;
    return CostDto.from(cost);
  }
}
