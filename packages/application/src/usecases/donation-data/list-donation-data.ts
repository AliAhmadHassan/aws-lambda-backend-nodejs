import type { IDonationDataRepository } from "@ext/domain";
import { DonationDataDto } from "../../dtos/donation-data.dto.js";

export class ListDonationDataUseCase {
  constructor(private readonly repo: IDonationDataRepository) {}

  async execute(take?: number, skip?: number) {
    const donationDataCollection = await this.repo.list(take, skip);
    return donationDataCollection.map(DonationDataDto.from);
  }
}
