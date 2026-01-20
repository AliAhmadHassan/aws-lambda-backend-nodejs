import type {
  IUserEnableRepository,
  UserEnableId,
  UserEnableRepositoryCreateInput
} from "@ext/domain";
import { UserEnable } from "@ext/domain";
import type { UserEnable as UserEnableModel } from "@prisma/client";
import { prisma } from "../prisma/client.js";

export class UserEnableRepositoryPg implements IUserEnableRepository {
  async create(input: UserEnableRepositoryCreateInput): Promise<UserEnable> {
    const row = await prisma.userEnable.create({ data: input });
    return this.toEntity(row);
  }

  async update(
    id: UserEnableId,
    input: Partial<UserEnableRepositoryCreateInput>
  ): Promise<UserEnable> {
    const row = await prisma.userEnable.update({ where: { id }, data: input });
    return this.toEntity(row);
  }

  async delete(id: UserEnableId): Promise<void> {
    await prisma.userEnable.delete({ where: { id } });
  }

  async getById(id: UserEnableId): Promise<UserEnable | null> {
    const row = await prisma.userEnable.findUnique({ where: { id } });
    return row ? this.toEntity(row) : null;
  }

  async list(take = 50, skip = 0): Promise<UserEnable[]> {
    const rows = await prisma.userEnable.findMany({
      take,
      skip,
      orderBy: { createdAt: "desc" }
    });
    return rows.map((row) => this.toEntity(row));
  }

  async listByLoteId(loteId: string, take = 50, skip = 0): Promise<UserEnable[]> {
    const rows = await prisma.userEnable.findMany({
      where: { loteId },
      take,
      skip,
      orderBy: { createdAt: "desc" }
    });
    return rows.map((row) => this.toEntity(row));
  }

  private toEntity(row: UserEnableModel): UserEnable {
    return new UserEnable(
      row.id,
      row.loteId,
      row.exercise,
      row.presidentId,
      row.partyId,
      row.sSN,
      row.voterId,
      row.name,
      row.profile,
      row.activateKey,
      row.oldPassword,
      row.newPassword,
      row.email,
      row.alternativeEmail,
      row.dOB,
      row.addressId,
      row.phoneId,
      row.pDFPath
    );
  }
}
