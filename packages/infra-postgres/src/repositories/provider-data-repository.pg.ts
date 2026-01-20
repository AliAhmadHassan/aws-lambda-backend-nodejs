import type {
  ProviderDataId,
  ProviderDataRepositoryCreateInput,
  IProviderDataRepository
} from "@ext/domain";
import { ProviderData } from "@ext/domain";
import type { ProviderData as ProviderDataModel } from "@prisma/client";
import { prisma } from "../prisma/client.js";

export class ProviderDataRepositoryPg implements IProviderDataRepository {
  async create(input: ProviderDataRepositoryCreateInput): Promise<ProviderData> {
    const row = await prisma.providerData.create({ data: input });
    return this.toEntity(row);
  }

  async update(
    id: ProviderDataId,
    input: Partial<ProviderDataRepositoryCreateInput>
  ): Promise<ProviderData> {
    const row = await prisma.providerData.update({ where: { id }, data: input });
    return this.toEntity(row);
  }

  async delete(id: ProviderDataId): Promise<void> {
    await prisma.providerData.delete({ where: { id } });
  }

  async getById(id: ProviderDataId): Promise<ProviderData | null> {
    const row = await prisma.providerData.findUnique({ where: { id } });
    return row ? this.toEntity(row) : null;
  }

  async list(take = 50, skip = 0): Promise<ProviderData[]> {
    const rows = await prisma.providerData.findMany({
      take,
      skip,
      orderBy: { createdAt: "desc" }
    });
    return rows.map((row) => this.toEntity(row));
  }

  private toEntity(row: ProviderDataModel): ProviderData {
    return new ProviderData(row.id, row.typeOfProvider, row.sSN, row.personName);
  }
}
