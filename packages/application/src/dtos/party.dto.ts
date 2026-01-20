import type { Party } from "@ext/domain";

export class PartyDto {
  constructor(
    public readonly id: Party["id"],
    public readonly ssn: Party["ssn"],
    public readonly name: Party["name"],
    public readonly number: Party["number"],
    public readonly sphere: Party["sphere"],
    public readonly state: Party["state"],
    public readonly district: Party["district"]
  ) {}

  static from(party: Party) {
    return new PartyDto(
      party.id,
      party.ssn,
      party.name,
      party.number,
      party.sphere,
      party.state,
      party.district
    );
  }
}
