import type { AddressId, AddressRepositoryCreateInput, IAddressRepository } from "@ext/domain";
import { Address, TypeOfAddress } from "@ext/domain";
import type { Address as AddressModel } from "@prisma/client";
import { prisma } from "../prisma/client.js";

export class AddressRepositoryPg implements IAddressRepository {
  async create(input: AddressRepositoryCreateInput): Promise<Address> {
    const row = await prisma.address.create({ data: input });
    return this.toEntity(row);
  }

  async update(id: AddressId, input: Partial<AddressRepositoryCreateInput>): Promise<Address> {
    const row = await prisma.address.update({ where: { id }, data: input });
    return this.toEntity(row);
  }

  async delete(id: AddressId): Promise<void> {
    await prisma.address.delete({ where: { id } });
  }

  async getById(id: AddressId): Promise<Address | null> {
    const row = await prisma.address.findUnique({ where: { id } });
    return row ? this.toEntity(row) : null;
  }

  async list(take = 50, skip = 0): Promise<Address[]> {
    const rows = await prisma.address.findMany({
      take,
      skip,
      orderBy: { createdAt: "desc" }
    });
    return rows.map((row) => this.toEntity(row));
  }

  private toEntity(row: AddressModel): Address {
    return new Address(
      row.id,
      row.typeOfAddress as TypeOfAddress,
      row.street,
      row.addressNumber,
      row.complement ?? undefined,
      row.state,
      row.county,
      row.zipcode
    );
  }
}
