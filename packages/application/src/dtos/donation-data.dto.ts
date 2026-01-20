import type { DonationData } from "@ext/domain";

export class DonationDataDto {
  constructor(
    public readonly id: DonationData["id"],
    public readonly loteId: DonationData["loteId"],
    public readonly externalId: DonationData["externalId"],
    public readonly presidentId: DonationData["presidentId"],
    public readonly accountant: DonationData["accountant"],
    public readonly accountantYear: DonationData["accountantYear"],
    public readonly receipt: DonationData["receipt"],
    public readonly documentDataId: DonationData["documentDataId"],
    public readonly donationCostId: DonationData["donationCostId"],
    public readonly providerDataId: DonationData["providerDataId"],
    public readonly expenseClassificationId: DonationData["expenseClassificationId"]
  ) {}

  static from(donationData: DonationData) {
    return new DonationDataDto(
      donationData.id,
      donationData.loteId,
      donationData.externalId,
      donationData.presidentId,
      donationData.accountant,
      donationData.accountantYear,
      donationData.receipt,
      donationData.documentDataId,
      donationData.donationCostId,
      donationData.providerDataId,
      donationData.expenseClassificationId
    );
  }
}
