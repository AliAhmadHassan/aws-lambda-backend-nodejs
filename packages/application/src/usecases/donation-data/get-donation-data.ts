import type { IDonationDataRepository } from "@ext/domain";
import { DonationDataDto } from "../../dtos/donation-data.dto.js";

export class GetDonationDataUseCase {
  constructor(private readonly repo: IDonationDataRepository) {}

  async execute(id: string) {
    const donationData = await this.repo.getById(id);
    if (!donationData) return null;
    return DonationDataDto.from(donationData);
  }
}
