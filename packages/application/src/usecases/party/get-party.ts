import type { IPartyRepository } from "@ext/domain";
import { PartyDto } from "../../dtos/party.dto.js";

export class GetPartyUseCase {
  constructor(private readonly repo: IPartyRepository) {}

  async execute(id: string) {
    const party = await this.repo.getById(id);
    if (!party) return null;
    return PartyDto.from(party);
  }
}
