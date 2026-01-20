import type {
  ISourceResourceRepository,
  SourceResourceId,
  SourceResourceRepositoryCreateInput
} from "@ext/domain";
import {
  NatureOfResource,
  OriginOfResource,
  ReleaseType,
  SourceResource,
  TypeOfSourceResource
} from "@ext/domain";
import type { SourceResource as SourceResourceModel } from "@prisma/client";
import { prisma } from "../prisma/client.js";

export class SourceResourceRepositoryPg implements ISourceResourceRepository {
  async create(input: SourceResourceRepositoryCreateInput): Promise<SourceResource> {
    const row = await prisma.sourceResource.create({ data: input });
    return this.toEntity(row);
  }

  async update(
    id: SourceResourceId,
    input: Partial<SourceResourceRepositoryCreateInput>
  ): Promise<SourceResource> {
    const row = await prisma.sourceResource.update({ where: { id }, data: input });
    return this.toEntity(row);
  }

  async delete(id: SourceResourceId): Promise<void> {
    await prisma.sourceResource.delete({ where: { id } });
  }

  async getById(id: SourceResourceId): Promise<SourceResource | null> {
    const row = await prisma.sourceResource.findUnique({ where: { id } });
    return row ? this.toEntity(row) : null;
  }

  async list(take = 50, skip = 0): Promise<SourceResource[]> {
    const rows = await prisma.sourceResource.findMany({
      take,
      skip,
      orderBy: { createdAt: "desc" }
    });
    return rows.map((row) => this.toEntity(row));
  }

  async listByLoteId(loteId: string, take = 50, skip = 0): Promise<SourceResource[]> {
    const rows = await prisma.sourceResource.findMany({
      where: { loteId },
      take,
      skip,
      orderBy: { createdAt: "desc" }
    });
    return rows.map((row) => this.toEntity(row));
  }

  async listByBankDataId(bankDataId: string, take = 50, skip = 0): Promise<SourceResource[]> {
    const rows = await prisma.sourceResource.findMany({
      where: { bankDataId },
      take,
      skip,
      orderBy: { createdAt: "desc" }
    });
    return rows.map((row) => this.toEntity(row));
  }

  private toEntity(row: SourceResourceModel): SourceResource {
    return new SourceResource(
      row.id,
      row.loteId,
      row.releaseType as ReleaseType,
      row.entryDate,
      row.value,
      row.originOfResource as OriginOfResource,
      row.natureOfResource as NatureOfResource,
      row.typeOfSourceResource as TypeOfSourceResource,
      row.ssnOrEin,
      row.name,
      row.revenueClassification,
      row.voterRegistrationCard,
      row.donationReceiptNo,
      row.typeOfResource,
      row.type,
      row.bankDataId,
      row.exercise,
      row.accountProvider
    );
  }
}
