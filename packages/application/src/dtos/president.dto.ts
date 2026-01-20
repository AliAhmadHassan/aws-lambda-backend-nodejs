import type { President } from "@ext/domain";

export class PresidentDto {
  constructor(
    public readonly id: President["id"],
    public readonly dOB: President["dOB"] | undefined,
    public readonly addressId: President["addressId"] | undefined,
    public readonly phoneId: President["phoneId"] | undefined
  ) {}

  static from(president: President) {
    return new PresidentDto(president.id, president.dOB, president.addressId, president.phoneId);
  }
}
