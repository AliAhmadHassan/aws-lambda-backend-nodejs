import type { IAddressRepository } from "@ext/domain";
import { AddressDto } from "../../dtos/address.dto.js";

export class GetAddressUseCase {
  constructor(private readonly repo: IAddressRepository) {}

  async execute(id: string) {
    const address = await this.repo.getById(id);
    if (!address) return null;
    return AddressDto.from(address);
  }
}
