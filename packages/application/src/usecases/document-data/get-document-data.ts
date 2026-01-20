import type { IDocumentDataRepository } from "@ext/domain";
import { DocumentDataDto } from "../../dtos/document-data.dto.js";

export class GetDocumentDataUseCase {
  constructor(private readonly repo: IDocumentDataRepository) {}

  async execute(id: string) {
    const documentData = await this.repo.getById(id);
    if (!documentData) return null;
    return DocumentDataDto.from(documentData);
  }
}
