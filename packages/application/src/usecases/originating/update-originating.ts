import type { OriginatingRepositoryCreateInput, IOriginatingRepository } from "@ext/domain";

export class UpdateOriginatingUseCase {
  constructor(private readonly repo: IOriginatingRepository) {}

  async execute(id: string, input: Partial<OriginatingRepositoryCreateInput>) {
    return this.repo.update(id, input);
  }
}
