import type { DonationDataRepositoryCreateInput, IDonationDataRepository } from "@ext/domain";

export class CreateDonationDataUseCase {
  constructor(private readonly repo: IDonationDataRepository) {}

  async execute(input: DonationDataRepositoryCreateInput) {
    const donationData = await this.repo.create(input);
    return { id: donationData.id };
  }
}
