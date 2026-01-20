import type { Address } from "@ext/domain";

export class AddressDto {
  constructor(
    public readonly id: Address["id"],
    public readonly typeOfAddress: Address["typeOfAddress"],
    public readonly street: Address["street"],
    public readonly addressNumber: Address["addressNumber"],
    public readonly complement: Address["complement"] | undefined,
    public readonly state: Address["state"],
    public readonly county: Address["county"],
    public readonly zipcode: Address["zipcode"]
  ) {}

  static from(address: Address) {
    return new AddressDto(
      address.id,
      address.typeOfAddress,
      address.street,
      address.addressNumber,
      address.complement ?? undefined,
      address.state,
      address.county,
      address.zipcode
    );
  }
}
