import type { IAddressRepository } from "@ext/domain";

export class DeleteAddressUseCase {
  constructor(private readonly repo: IAddressRepository) {}

  async execute(id: string) {
    await this.repo.delete(id);
  }
}
