import type { DocumentDataRepositoryCreateInput, IDocumentDataRepository } from "@ext/domain";

export class UpdateDocumentDataUseCase {
  constructor(private readonly repo: IDocumentDataRepository) {}

  async execute(id: string, input: Partial<DocumentDataRepositoryCreateInput>) {
    return this.repo.update(id, input);
  }
}
