import type { IDonationDataRepository } from "@ext/domain";

export class DeleteDonationDataUseCase {
  constructor(private readonly repo: IDonationDataRepository) {}

  async execute(id: string) {
    await this.repo.delete(id);
  }
}
