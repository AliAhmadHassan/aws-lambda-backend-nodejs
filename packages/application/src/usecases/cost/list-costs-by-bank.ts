import type { ICostRepository } from "@ext/domain";
import { CostDto } from "../../dtos/cost.dto.js";

export class ListCostsByBankUseCase {
  constructor(private readonly repo: ICostRepository) {}

  async execute(bankId: string, take?: number, skip?: number) {
    const costs = await this.repo.listByBankId(bankId, take, skip);
    return costs.map(CostDto.from);
  }
}
