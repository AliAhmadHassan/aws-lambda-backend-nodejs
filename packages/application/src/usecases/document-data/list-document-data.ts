import type { IDocumentDataRepository } from "@ext/domain";
import { DocumentDataDto } from "../../dtos/document-data.dto.js";

export class ListDocumentDataUseCase {
  constructor(private readonly repo: IDocumentDataRepository) {}

  async execute(take?: number, skip?: number) {
    const documents = await this.repo.list(take, skip);
    return documents.map(DocumentDataDto.from);
  }
}
