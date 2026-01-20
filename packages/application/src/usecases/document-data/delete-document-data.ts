import type { IDocumentDataRepository } from "@ext/domain";

export class DeleteDocumentDataUseCase {
  constructor(private readonly repo: IDocumentDataRepository) {}

  async execute(id: string) {
    await this.repo.delete(id);
  }
}
