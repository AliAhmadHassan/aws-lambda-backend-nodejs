import type {
  ExpenseDetailId,
  ExpenseDetailRepositoryCreateInput,
  IExpenseDetailRepository
} from "@ext/domain";
import { ExpenseDetail } from "@ext/domain";
import type { ExpenseDetail as ExpenseDetailModel } from "@prisma/client";
import { prisma } from "../prisma/client.js";

export class ExpenseDetailRepositoryPg implements IExpenseDetailRepository {
  async create(input: ExpenseDetailRepositoryCreateInput): Promise<ExpenseDetail> {
    const row = await prisma.expenseDetail.create({ data: input });
    return this.toEntity(row);
  }

  async update(
    id: ExpenseDetailId,
    input: Partial<ExpenseDetailRepositoryCreateInput>
  ): Promise<ExpenseDetail> {
    const row = await prisma.expenseDetail.update({ where: { id }, data: input });
    return this.toEntity(row);
  }

  async delete(id: ExpenseDetailId): Promise<void> {
    await prisma.expenseDetail.delete({ where: { id } });
  }

  async getById(id: ExpenseDetailId): Promise<ExpenseDetail | null> {
    const row = await prisma.expenseDetail.findUnique({ where: { id } });
    return row ? this.toEntity(row) : null;
  }

  async list(take = 50, skip = 0): Promise<ExpenseDetail[]> {
    const rows = await prisma.expenseDetail.findMany({
      take,
      skip,
      orderBy: { createdAt: "desc" }
    });
    return rows.map((row) => this.toEntity(row));
  }

  async listByExpenseClassificationId(expenseClassificationId: string, take = 50, skip = 0): Promise<ExpenseDetail[]> {
    const rows = await prisma.expenseDetail.findMany({
      where: { expenseClassificationId },
      take,
      skip,
      orderBy: { createdAt: "desc" }
    });
    return rows.map((row) => this.toEntity(row));
  }

  private toEntity(row: ExpenseDetailModel): ExpenseDetail {
    return new ExpenseDetail(
      row.id,
      row.shortDescription,
      row.beneficiarysName,
      row.positionPoliticalParty,
      row.vehicleLicensePlate,
      row.quantity,
      row.itemValue,
      row.finality,
      row.fillBeneficiary,
      row.fillFinality,
      row.fillQuantity,
      row.expenseClassificationId
    );
  }
}
