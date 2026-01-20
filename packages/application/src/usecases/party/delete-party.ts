import type { IPartyRepository } from "@ext/domain";

export class DeletePartyUseCase {
  constructor(private readonly repo: IPartyRepository) {}

  async execute(id: string) {
    await this.repo.delete(id);
  }
}
