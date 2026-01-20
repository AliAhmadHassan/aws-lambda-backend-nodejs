import type { DonationDataRepositoryCreateInput, IDonationDataRepository } from "@ext/domain";

export class UpdateDonationDataUseCase {
  constructor(private readonly repo: IDonationDataRepository) {}

  async execute(id: string, input: Partial<DonationDataRepositoryCreateInput>) {
    return this.repo.update(id, input);
  }
}
