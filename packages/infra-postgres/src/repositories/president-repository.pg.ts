import type {
  PresidentId,
  PresidentRepositoryCreateInput,
  IPresidentRepository,
} from "@ext/domain";
import { President } from "@ext/domain";
import type { President as PresidentModel } from "@prisma/client";
import { prisma } from "../prisma/client.js";

export class PresidentRepositoryPg implements IPresidentRepository {
  async create(input: PresidentRepositoryCreateInput): Promise<President> {
    const row = await prisma.president.create({ data: input });
    return this.toEntity(row);
  }

  async update(
    id: PresidentId,
    input: Partial<PresidentRepositoryCreateInput>,
  ): Promise<President> {
    const row = await prisma.president.update({ where: { id }, data: input });
    return this.toEntity(row);
  }

  async delete(id: PresidentId): Promise<void> {
    await prisma.president.delete({ where: { id } });
  }

  async getById(id: PresidentId): Promise<President | null> {
    const row = await prisma.president.findUnique({ where: { id } });
    return row ? this.toEntity(row) : null;
  }

  async list(take = 50, skip = 0): Promise<President[]> {
    const rows = await prisma.president.findMany({
      take,
      skip,
      orderBy: { createdAt: "desc" },
    });
    return rows.map((row) => this.toEntity(row));
  }

  private toEntity(row: PresidentModel): President {
    return new President(
      row.id,
      row.dOB ?? undefined,
      row.addressId ?? undefined,
      row.phoneId ?? undefined,
    );
  }
}
