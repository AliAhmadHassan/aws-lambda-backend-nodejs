import type { IDonationDataRepository } from "@ext/domain";
import { DonationDataDto } from "../../dtos/donation-data.dto.js";

export class ListDonationDataByLoteUseCase {
  constructor(private readonly repo: IDonationDataRepository) {}

  async execute(loteId: string, take?: number, skip?: number) {
    const donationDataCollection = await this.repo.listByLoteId(loteId, take, skip);
    return donationDataCollection.map(DonationDataDto.from);
  }
}
