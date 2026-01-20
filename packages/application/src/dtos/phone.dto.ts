import type { Phone } from "@ext/domain";

export class PhoneDto {
  constructor(
    public readonly id: Phone["id"],
    public readonly typeOfPhone: Phone["typeOfPhone"],
    public readonly dDI: Phone["dDI"],
    public readonly dDD: Phone["dDD"],
    public readonly phoneNumber: Phone["phoneNumber"]
  ) {}

  static from(phone: Phone) {
    return new PhoneDto(phone.id, phone.typeOfPhone, phone.dDI, phone.dDD, phone.phoneNumber);
  }
}
