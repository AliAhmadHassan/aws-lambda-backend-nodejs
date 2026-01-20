import type { ISourceResourceRepository, SourceResourceRepositoryCreateInput } from "@ext/domain";

export class CreateSourceResourceUseCase {
  constructor(private readonly repo: ISourceResourceRepository) {}

  async execute(input: SourceResourceRepositoryCreateInput) {
    const sourceResource = await this.repo.create(input);
    return { id: sourceResource.id };
  }
}
