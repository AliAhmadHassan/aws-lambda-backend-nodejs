import type { ISourceResourceRepository } from "@ext/domain";

export class DeleteSourceResourceUseCase {
  constructor(private readonly repo: ISourceResourceRepository) {}

  async execute(id: string) {
    await this.repo.delete(id);
  }
}
