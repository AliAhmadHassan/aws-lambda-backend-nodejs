import type {
  ExpenseClassificationId,
  ExpenseClassificationRepositoryCreateInput,
  IExpenseClassificationRepository
} from "@ext/domain";
import { ExpenseClassification } from "@ext/domain";
import type { ExpenseClassification as ExpenseClassificationModel } from "@prisma/client";
import { prisma } from "../prisma/client.js";

export class ExpenseClassificationRepositoryPg implements IExpenseClassificationRepository {
  async create(input: ExpenseClassificationRepositoryCreateInput): Promise<ExpenseClassification> {
    const row = await prisma.expenseClassification.create({ data: input });
    return this.toEntity(row);
  }

  async update(
    id: ExpenseClassificationId,
    input: Partial<ExpenseClassificationRepositoryCreateInput>
  ): Promise<ExpenseClassification> {
    const row = await prisma.expenseClassification.update({ where: { id }, data: input });
    return this.toEntity(row);
  }

  async delete(id: ExpenseClassificationId): Promise<void> {
    await prisma.expenseClassification.delete({ where: { id } });
  }

  async getById(id: ExpenseClassificationId): Promise<ExpenseClassification | null> {
    const row = await prisma.expenseClassification.findUnique({ where: { id } });
    return row ? this.toEntity(row) : null;
  }

  async list(take = 50, skip = 0): Promise<ExpenseClassification[]> {
    const rows = await prisma.expenseClassification.findMany({
      take,
      skip,
      orderBy: { createdAt: "desc" }
    });
    return rows.map((row) => this.toEntity(row));
  }

  private toEntity(row: ExpenseClassificationModel): ExpenseClassification {
    return new ExpenseClassification(row.id, row.expenseDescription, row.sPCAExpenseDescription, row.expenseValue);
  }
}
