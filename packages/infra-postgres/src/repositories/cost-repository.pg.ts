import type { CostId, CostRepositoryCreateInput, ICostRepository } from "@ext/domain";
import { Cost } from "@ext/domain";
import type { Cost as CostModel } from "@prisma/client";
import { prisma } from "../prisma/client.js";

export class CostRepositoryPg implements ICostRepository {
  async create(input: CostRepositoryCreateInput): Promise<Cost> {
    const row = await prisma.cost.create({ data: input });
    return this.toEntity(row);
  }

  async update(id: CostId, input: Partial<CostRepositoryCreateInput>): Promise<Cost> {
    const row = await prisma.cost.update({ where: { id }, data: input });
    return this.toEntity(row);
  }

  async delete(id: CostId): Promise<void> {
    await prisma.cost.delete({ where: { id } });
  }

  async getById(id: CostId): Promise<Cost | null> {
    const row = await prisma.cost.findUnique({ where: { id } });
    return row ? this.toEntity(row) : null;
  }

  async list(take = 50, skip = 0): Promise<Cost[]> {
    const rows = await prisma.cost.findMany({
      take,
      skip,
      orderBy: { createdAt: "desc" }
    });
    return rows.map((row) => this.toEntity(row));
  }

  async listByBankId(bankId: string, take = 50, skip = 0): Promise<Cost[]> {
    const rows = await prisma.cost.findMany({
      where: { bankId },
      take,
      skip,
      orderBy: { createdAt: "desc" }
    });
    return rows.map((row) => this.toEntity(row));
  }

  private toEntity(row: CostModel): Cost {
    return new Cost(row.id, row.bankId, row.accountType);
  }
}
