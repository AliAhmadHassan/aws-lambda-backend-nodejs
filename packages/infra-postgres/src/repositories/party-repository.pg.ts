import type { PartyId, PartyRepositoryCreateInput, IPartyRepository } from "@ext/domain";
import { Party } from "@ext/domain";
import type { Party as PartyModel } from "@prisma/client";
import { prisma } from "../prisma/client.js";

export class PartyRepositoryPg implements IPartyRepository {
  async create(input: PartyRepositoryCreateInput): Promise<Party> {
    const row = await prisma.party.create({ data: input });
    return this.toEntity(row);
  }

  async update(id: PartyId, input: Partial<PartyRepositoryCreateInput>): Promise<Party> {
    const row = await prisma.party.update({ where: { id }, data: input });
    return this.toEntity(row);
  }

  async delete(id: PartyId): Promise<void> {
    await prisma.party.delete({ where: { id } });
  }

  async getById(id: PartyId): Promise<Party | null> {
    const row = await prisma.party.findUnique({ where: { id } });
    return row ? this.toEntity(row) : null;
  }

  async list(take = 50, skip = 0): Promise<Party[]> {
    const rows = await prisma.party.findMany({
      take,
      skip,
      orderBy: { createdAt: "desc" }
    });
    return rows.map((row) => this.toEntity(row));
  }

  private toEntity(row: PartyModel): Party {
    return new Party(row.id, row.ssn, row.name, row.number, row.sphere, row.state, row.district);
  }
}
