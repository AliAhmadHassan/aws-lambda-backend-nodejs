import type { ILoteRepository, Lote as LoteEntity } from "@ext/domain";
import { Lote, TypeOfRPA } from "@ext/domain";
import type { Lote as LoteModel } from "@prisma/client";
import { prisma } from "../prisma/client.js";

export class LoteRepositoryPg implements ILoteRepository {
  async create(input: {
    clientId: string;
    loginId: string;
    typeOfRPA?: TypeOfRPA;
  }): Promise<LoteEntity> {
    const row = await prisma.lote.create({
      data: {
        clientId: input.clientId,
        loginId: input.loginId,
        typeOfRPA: input.typeOfRPA ?? TypeOfRPA.ExpenseData,
      },
    });
    return this.toEntity(row);
  }

  async update(
    id: string,
    input: { clientId?: string; loginId?: string; typeOfRPA?: TypeOfRPA },
  ): Promise<LoteEntity> {
    const row = await prisma.lote.update({ where: { id }, data: input });
    return this.toEntity(row);
  }

  async delete(id: string): Promise<void> {
    await prisma.lote.delete({ where: { id } });
  }

  async getById(id: string): Promise<LoteEntity | null> {
    const row = await prisma.lote.findUnique({ where: { id } });
    return row ? this.toEntity(row) : null;
  }

  async listByClientId(
    clientId: string,
    take = 50,
    skip = 0,
  ): Promise<LoteEntity[]> {
    const rows = await prisma.lote.findMany({
      where: { clientId },
      take,
      skip,
      orderBy: { createdAt: "desc" },
    });
    return rows.map((row) => this.toEntity(row));
  }

  async list(take = 50, skip = 0): Promise<LoteEntity[]> {
    const rows = await prisma.lote.findMany({
      take,
      skip,
      orderBy: { createdAt: "desc" },
    });
    return rows.map((row) => this.toEntity(row));
  }

  private toEntity(row: LoteModel): LoteEntity {
    return new Lote(
      row.id,
      row.clientId,
      row.loginId,
      row.typeOfRPA as TypeOfRPA,
      row.createdAt,
      row.updatedAt ?? undefined,
    );
  }
}
