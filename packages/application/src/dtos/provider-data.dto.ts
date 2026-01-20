import type { ProviderData } from "@ext/domain";

export class ProviderDataDto {
  constructor(
    public readonly id: ProviderData["id"],
    public readonly typeOfProvider: ProviderData["typeOfProvider"],
    public readonly sSN: ProviderData["sSN"],
    public readonly personName: ProviderData["personName"]
  ) {}

  static from(provider: ProviderData) {
    return new ProviderDataDto(provider.id, provider.typeOfProvider, provider.sSN, provider.personName);
  }
}
