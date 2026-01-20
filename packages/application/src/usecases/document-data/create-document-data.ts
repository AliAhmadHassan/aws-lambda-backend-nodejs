import type { DocumentDataRepositoryCreateInput, IDocumentDataRepository } from "@ext/domain";

export class CreateDocumentDataUseCase {
  constructor(private readonly repo: IDocumentDataRepository) {}

  async execute(input: DocumentDataRepositoryCreateInput) {
    const documentData = await this.repo.create(input);
    return { id: documentData.id };
  }
}
