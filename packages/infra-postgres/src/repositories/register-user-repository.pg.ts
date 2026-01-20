import type {
  IRegisterUserRepository,
  RegisterUserId,
  RegisterUserRepositoryCreateInput
} from "@ext/domain";
import { RegisterUser } from "@ext/domain";
import type { RegisterUser as RegisterUserModel } from "@prisma/client";
import { prisma } from "../prisma/client.js";

export class RegisterUserRepositoryPg implements IRegisterUserRepository {
  async create(input: RegisterUserRepositoryCreateInput): Promise<RegisterUser> {
    const row = await prisma.registerUser.create({ data: input });
    return this.toEntity(row);
  }

  async update(
    id: RegisterUserId,
    input: Partial<RegisterUserRepositoryCreateInput>
  ): Promise<RegisterUser> {
    const row = await prisma.registerUser.update({ where: { id }, data: input });
    return this.toEntity(row);
  }

  async delete(id: RegisterUserId): Promise<void> {
    await prisma.registerUser.delete({ where: { id } });
  }

  async getById(id: RegisterUserId): Promise<RegisterUser | null> {
    const row = await prisma.registerUser.findUnique({ where: { id } });
    return row ? this.toEntity(row) : null;
  }

  async list(take = 50, skip = 0): Promise<RegisterUser[]> {
    const rows = await prisma.registerUser.findMany({
      take,
      skip,
      orderBy: { createdAt: "desc" }
    });
    return rows.map((row) => this.toEntity(row));
  }

  async listByLoteId(loteId: string, take = 50, skip = 0): Promise<RegisterUser[]> {
    const rows = await prisma.registerUser.findMany({
      where: { loteId },
      take,
      skip,
      orderBy: { createdAt: "desc" }
    });
    return rows.map((row) => this.toEntity(row));
  }

  private toEntity(row: RegisterUserModel): RegisterUser {
    return new RegisterUser(
      row.id,
      row.loteId,
      row.year,
      row.accountabilityPeriodFrom,
      row.accountabilityPeriodTo,
      row.email,
      row.password,
      row.partyId,
      row.presidentId
    );
  }
}
