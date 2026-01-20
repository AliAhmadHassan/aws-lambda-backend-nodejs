import type { IPartyRepository } from "@ext/domain";
import { PartyDto } from "../../dtos/party.dto.js";

export class ListPartiesUseCase {
  constructor(private readonly repo: IPartyRepository) {}

  async execute(take?: number, skip?: number) {
    const parties = await this.repo.list(take, skip);
    return parties.map(PartyDto.from);
  }
}
