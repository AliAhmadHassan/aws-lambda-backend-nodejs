import type { Cost } from "@ext/domain";

export class CostDto {
  constructor(
    public readonly id: Cost["id"],
    public readonly bankId: Cost["bankId"],
    public readonly accountType: Cost["accountType"]
  ) {}

  static from(cost: Cost) {
    return new CostDto(cost.id, cost.bankId, cost.accountType);
  }
}
