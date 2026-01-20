import type { ILoginRepository, Login as LoginEntity } from "@ext/domain";
import { Login } from "@ext/domain";
import type { Login as LoginModel } from "@prisma/client";
import { prisma } from "../prisma/client.js";

export class LoginRepositoryPg implements ILoginRepository {
  async create(input: {
    userName: string;
    password: string;
  }): Promise<LoginEntity> {
    const row = await prisma.login.create({ data: input });
    return this.toEntity(row);
  }

  async update(
    id: string,
    input: { userName?: string; password?: string },
  ): Promise<LoginEntity> {
    const row = await prisma.login.update({ where: { id }, data: input });
    return this.toEntity(row);
  }

  async delete(id: string): Promise<void> {
    await prisma.login.delete({ where: { id } });
  }

  async getById(id: string): Promise<LoginEntity | null> {
    const row = await prisma.login.findUnique({ where: { id } });
    return row ? this.toEntity(row) : null;
  }

  async list(take = 50, skip = 0): Promise<LoginEntity[]> {
    const rows = await prisma.login.findMany({
      take,
      skip,
      orderBy: { createdAt: "desc" },
    });
    return rows.map((row) => this.toEntity(row));
  }

  private toEntity(row: LoginModel): LoginEntity {
    return new Login(
      row.id,
      row.userName,
      row.password,
      row.createdAt,
      row.updatedAt ?? undefined,
    );
  }
}
