import type { SourceResource } from "@ext/domain";

export class SourceResourceDto {
  constructor(
    public readonly id: SourceResource["id"],
    public readonly loteId: SourceResource["loteId"],
    public readonly releaseType: SourceResource["releaseType"],
    public readonly entryDate: SourceResource["entryDate"],
    public readonly value: SourceResource["value"],
    public readonly originOfResource: SourceResource["originOfResource"],
    public readonly natureOfResource: SourceResource["natureOfResource"],
    public readonly typeOfSourceResource: SourceResource["typeOfSourceResource"],
    public readonly ssnOrEin: SourceResource["ssnOrEin"],
    public readonly name: SourceResource["name"],
    public readonly revenueClassification: SourceResource["revenueClassification"],
    public readonly voterRegistrationCard: SourceResource["voterRegistrationCard"],
    public readonly donationReceiptNo: SourceResource["donationReceiptNo"],
    public readonly typeOfResource: SourceResource["typeOfResource"],
    public readonly type: SourceResource["type"],
    public readonly bankDataId: SourceResource["bankDataId"],
    public readonly exercise: SourceResource["exercise"],
    public readonly accountProvider: SourceResource["accountProvider"]
  ) {}

  static from(sourceResource: SourceResource) {
    return new SourceResourceDto(
      sourceResource.id,
      sourceResource.loteId,
      sourceResource.releaseType,
      sourceResource.entryDate,
      sourceResource.value,
      sourceResource.originOfResource,
      sourceResource.natureOfResource,
      sourceResource.typeOfSourceResource,
      sourceResource.ssnOrEin,
      sourceResource.name,
      sourceResource.revenueClassification,
      sourceResource.voterRegistrationCard,
      sourceResource.donationReceiptNo,
      sourceResource.typeOfResource,
      sourceResource.type,
      sourceResource.bankDataId,
      sourceResource.exercise,
      sourceResource.accountProvider
    );
  }
}
