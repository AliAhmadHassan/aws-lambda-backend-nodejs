import type { OriginatingRepositoryCreateInput, IOriginatingRepository } from "@ext/domain";

export class CreateOriginatingUseCase {
  constructor(private readonly repo: IOriginatingRepository) {}

  async execute(input: OriginatingRepositoryCreateInput) {
    const originating = await this.repo.create(input);
    return { id: originating.id };
  }
}
