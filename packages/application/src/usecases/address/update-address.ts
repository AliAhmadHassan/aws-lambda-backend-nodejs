import type { AddressRepositoryCreateInput, IAddressRepository } from "@ext/domain";

export class UpdateAddressUseCase {
  constructor(private readonly repo: IAddressRepository) {}

  async execute(id: string, input: Partial<AddressRepositoryCreateInput>) {
    return this.repo.update(id, input);
  }
}
