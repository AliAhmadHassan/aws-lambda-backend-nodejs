import type { PartyRepositoryCreateInput, IPartyRepository } from "@ext/domain";

export class UpdatePartyUseCase {
  constructor(private readonly repo: IPartyRepository) {}

  async execute(id: string, input: Partial<PartyRepositoryCreateInput>) {
    return this.repo.update(id, input);
  }
}
