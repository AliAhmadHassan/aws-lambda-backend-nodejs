import type { PhoneId, PhoneRepositoryCreateInput, IPhoneRepository } from "@ext/domain";
import { Phone, TypeOfPhone } from "@ext/domain";
import type { Phone as PhoneModel } from "@prisma/client";
import { prisma } from "../prisma/client.js";

export class PhoneRepositoryPg implements IPhoneRepository {
  async create(input: PhoneRepositoryCreateInput): Promise<Phone> {
    const row = await prisma.phone.create({ data: input });
    return this.toEntity(row);
  }

  async update(id: PhoneId, input: Partial<PhoneRepositoryCreateInput>): Promise<Phone> {
    const row = await prisma.phone.update({ where: { id }, data: input });
    return this.toEntity(row);
  }

  async delete(id: PhoneId): Promise<void> {
    await prisma.phone.delete({ where: { id } });
  }

  async getById(id: PhoneId): Promise<Phone | null> {
    const row = await prisma.phone.findUnique({ where: { id } });
    return row ? this.toEntity(row) : null;
  }

  async list(take = 50, skip = 0): Promise<Phone[]> {
    const rows = await prisma.phone.findMany({
      take,
      skip,
      orderBy: { createdAt: "desc" }
    });
    return rows.map((row) => this.toEntity(row));
  }

  private toEntity(row: PhoneModel): Phone {
    return new Phone(row.id, row.typeOfPhone as TypeOfPhone, row.dDI, row.dDD, row.phoneNumber);
  }
}
