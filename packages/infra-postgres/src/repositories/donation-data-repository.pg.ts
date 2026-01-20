import type { DonationDataId, DonationDataRepositoryCreateInput, IDonationDataRepository } from "@ext/domain";
import { DonationData } from "@ext/domain";
import type { DonationData as DonationDataModel } from "@prisma/client";
import { prisma } from "../prisma/client.js";

export class DonationDataRepositoryPg implements IDonationDataRepository {
  async create(input: DonationDataRepositoryCreateInput): Promise<DonationData> {
    const row = await prisma.donationData.create({ data: input });
    return this.toEntity(row);
  }

  async update(
    id: DonationDataId,
    input: Partial<DonationDataRepositoryCreateInput>
  ): Promise<DonationData> {
    const row = await prisma.donationData.update({ where: { id }, data: input });
    return this.toEntity(row);
  }

  async delete(id: DonationDataId): Promise<void> {
    await prisma.donationData.delete({ where: { id } });
  }

  async getById(id: DonationDataId): Promise<DonationData | null> {
    const row = await prisma.donationData.findUnique({ where: { id } });
    return row ? this.toEntity(row) : null;
  }

  async list(take = 50, skip = 0): Promise<DonationData[]> {
    const rows = await prisma.donationData.findMany({
      take,
      skip,
      orderBy: { createdAt: "desc" }
    });
    return rows.map((row) => this.toEntity(row));
  }

  async listByLoteId(loteId: string, take = 50, skip = 0): Promise<DonationData[]> {
    const rows = await prisma.donationData.findMany({
      where: { loteId },
      take,
      skip,
      orderBy: { createdAt: "desc" }
    });
    return rows.map((row) => this.toEntity(row));
  }

  private toEntity(row: DonationDataModel): DonationData {
    return new DonationData(
      row.id,
      row.loteId,
      row.externalId,
      row.presidentId,
      row.accountant,
      row.accountantYear,
      row.receipt,
      row.documentDataId,
      row.donationCostId,
      row.providerDataId,
      row.expenseClassificationId
    );
  }
}
