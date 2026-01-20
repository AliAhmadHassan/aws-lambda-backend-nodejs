import type { ISourceResourceRepository, SourceResourceRepositoryCreateInput } from "@ext/domain";

export class UpdateSourceResourceUseCase {
  constructor(private readonly repo: ISourceResourceRepository) {}

  async execute(id: string, input: Partial<SourceResourceRepositoryCreateInput>) {
    return this.repo.update(id, input);
  }
}
