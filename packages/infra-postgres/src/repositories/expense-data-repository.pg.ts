import type {
  ExpenseDataId,
  ExpenseDataRepositoryCreateInput,
  IExpenseDataRepository
} from "@ext/domain";
import { ExpenseData } from "@ext/domain";
import type { ExpenseData as ExpenseDataModel } from "@prisma/client";
import { prisma } from "../prisma/client.js";

export class ExpenseDataRepositoryPg implements IExpenseDataRepository {
  async create(input: ExpenseDataRepositoryCreateInput): Promise<ExpenseData> {
    const row = await prisma.expenseData.create({ data: input });
    return this.toEntity(row);
  }

  async update(id: ExpenseDataId, input: Partial<ExpenseDataRepositoryCreateInput>): Promise<ExpenseData> {
    const row = await prisma.expenseData.update({ where: { id }, data: input });
    return this.toEntity(row);
  }

  async delete(id: ExpenseDataId): Promise<void> {
    await prisma.expenseData.delete({ where: { id } });
  }

  async getById(id: ExpenseDataId): Promise<ExpenseData | null> {
    const row = await prisma.expenseData.findUnique({ where: { id } });
    return row ? this.toEntity(row) : null;
  }

  async list(take = 50, skip = 0): Promise<ExpenseData[]> {
    const rows = await prisma.expenseData.findMany({
      take,
      skip,
      orderBy: { createdAt: "desc" }
    });
    return rows.map((row) => this.toEntity(row));
  }

  async listByLoteId(loteId: string, take = 50, skip = 0): Promise<ExpenseData[]> {
    const rows = await prisma.expenseData.findMany({
      where: { loteId },
      take,
      skip,
      orderBy: { createdAt: "desc" }
    });
    return rows.map((row) => this.toEntity(row));
  }

  private toEntity(row: ExpenseDataModel): ExpenseData {
    return new ExpenseData(
      row.id,
      row.loteId,
      row.externalId,
      row.presidentId,
      row.accountant,
      row.accountantYear,
      row.receipt,
      row.documentDataId,
      row.expenseCostId,
      row.providerDataId,
      row.expenseClassificationId
    );
  }
}
