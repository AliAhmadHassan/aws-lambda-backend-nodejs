import type {
  BankDataId,
  BankDataRepositoryCreateInput,
  IBankDataRepository,
} from "@ext/domain";
import { BankData } from "@ext/domain";
import type { BankData as BankDataModel } from "@prisma/client";
import { prisma } from "../prisma/client.js";

export class BankDataRepositoryPg implements IBankDataRepository {
  async create(input: BankDataRepositoryCreateInput): Promise<BankData> {
    const row = await prisma.bankData.create({ data: input });
    return this.toEntity(row);
  }

  async update(
    id: BankDataId,
    input: Partial<BankDataRepositoryCreateInput>,
  ): Promise<BankData> {
    const row = await prisma.bankData.update({ where: { id }, data: input });
    return this.toEntity(row);
  }

  async delete(id: BankDataId): Promise<void> {
    await prisma.bankData.delete({ where: { id } });
  }

  async getById(id: BankDataId): Promise<BankData | null> {
    const row = await prisma.bankData.findUnique({ where: { id } });
    return row ? this.toEntity(row) : null;
  }

  async list(take = 50, skip = 0): Promise<BankData[]> {
    const rows = await prisma.bankData.findMany({
      take,
      skip,
      orderBy: { createdAt: "desc" },
    });
    return rows.map((row) => this.toEntity(row));
  }

  private toEntity(row: BankDataModel): BankData {
    return new BankData(
      row.id,
      row.bankAccount ?? undefined,
      row.bankStatementDocumentNumber ?? undefined,
      row.bank ?? undefined,
      row.agency,
      row.agencyDigit,
      row.currentAccount,
      row.currentAccountDigit,
    );
  }
}
