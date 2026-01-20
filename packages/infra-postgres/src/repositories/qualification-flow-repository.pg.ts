import type {
  IQualificationFlowRepository,
  QualificationFlowId,
  QualificationFlowRepositoryCreateInput,
} from "@ext/domain";
import { QualificationFlow } from "@ext/domain";
import type { QualificationFlow as QualificationFlowModel } from "@prisma/client";
import { prisma } from "../prisma/client.js";

export class QualificationFlowRepositoryPg implements IQualificationFlowRepository {
  async create(
    input: QualificationFlowRepositoryCreateInput,
  ): Promise<QualificationFlow> {
    const row = await prisma.qualificationFlow.create({ data: input });
    return this.toEntity(row);
  }

  async update(
    id: QualificationFlowId,
    input: Partial<QualificationFlowRepositoryCreateInput>,
  ): Promise<QualificationFlow> {
    const row = await prisma.qualificationFlow.update({
      where: { id },
      data: input,
    });
    return this.toEntity(row);
  }

  async delete(id: QualificationFlowId): Promise<void> {
    await prisma.qualificationFlow.delete({ where: { id } });
  }

  async getById(id: QualificationFlowId): Promise<QualificationFlow | null> {
    const row = await prisma.qualificationFlow.findUnique({ where: { id } });
    return row ? this.toEntity(row) : null;
  }

  async list(take = 50, skip = 0): Promise<QualificationFlow[]> {
    const rows = await prisma.qualificationFlow.findMany({
      take,
      skip,
      orderBy: { createdAt: "desc" },
    });
    return rows.map((row) => this.toEntity(row));
  }

  async listByLoteId(
    loteId: string,
    take = 50,
    skip = 0,
  ): Promise<QualificationFlow[]> {
    const rows = await prisma.qualificationFlow.findMany({
      where: { loteId },
      take,
      skip,
      orderBy: { createdAt: "desc" },
    });
    return rows.map((row) => this.toEntity(row));
  }

  private toEntity(row: QualificationFlowModel): QualificationFlow {
    return new QualificationFlow(
      row.id,
      row.loteId,
      row.partyId,
      row.exercise,
      row.periodOfAccountabilityFrom ?? undefined,
      row.periodOfAccountabilityTo ?? undefined,
      row.qualificationType,
      row.presidentId,
      row.activateKey ?? undefined,
    );
  }
}
