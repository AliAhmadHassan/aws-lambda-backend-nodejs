import type {
  IOriginatingRepository,
  OriginatingId,
  OriginatingRepositoryCreateInput
} from "@ext/domain";
import { Originating } from "@ext/domain";
import type { Originating as OriginatingModel } from "@prisma/client";
import { prisma } from "../prisma/client.js";

export class OriginatingRepositoryPg implements IOriginatingRepository {
  async create(input: OriginatingRepositoryCreateInput): Promise<Originating> {
    const row = await prisma.originating.create({ data: input });
    return this.toEntity(row);
  }

  async update(id: OriginatingId, input: Partial<OriginatingRepositoryCreateInput>): Promise<Originating> {
    const row = await prisma.originating.update({ where: { id }, data: input });
    return this.toEntity(row);
  }

  async delete(id: OriginatingId): Promise<void> {
    await prisma.originating.delete({ where: { id } });
  }

  async getById(id: OriginatingId): Promise<Originating | null> {
    const row = await prisma.originating.findUnique({ where: { id } });
    return row ? this.toEntity(row) : null;
  }

  async list(take = 50, skip = 0): Promise<Originating[]> {
    const rows = await prisma.originating.findMany({
      take,
      skip,
      orderBy: { createdAt: "desc" }
    });
    return rows.map((row) => this.toEntity(row));
  }

  async listByLoteId(loteId: string, take = 50, skip = 0): Promise<Originating[]> {
    const rows = await prisma.originating.findMany({
      where: { loteId },
      take,
      skip,
      orderBy: { createdAt: "desc" }
    });
    return rows.map((row) => this.toEntity(row));
  }

  private toEntity(row: OriginatingModel): Originating {
    return new Originating(
      row.id,
      row.loteId,
      row.transaction,
      row.name,
      row.sSN,
      row.forward,
      row.receipt,
      row.value,
      row.invoice
    );
  }
}
