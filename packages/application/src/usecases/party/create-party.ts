import type { PartyRepositoryCreateInput, IPartyRepository } from "@ext/domain";

export class CreatePartyUseCase {
  constructor(private readonly repo: IPartyRepository) {}

  async execute(input: PartyRepositoryCreateInput) {
    const party = await this.repo.create(input);
    return { id: party.id };
  }
}
