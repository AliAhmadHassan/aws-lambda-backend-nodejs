import type { IAddressRepository } from "@ext/domain";

export class ListAddressesUseCase {
  constructor(private readonly repo: IAddressRepository) {}

  async execute(take?: number, skip?: number) {
    return this.repo.list(take, skip);
  }
}
