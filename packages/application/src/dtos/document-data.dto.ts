import type { DocumentData } from "@ext/domain";

export class DocumentDataDto {
  constructor(
    public readonly id: DocumentData["id"],
    public readonly typeOfDocument: DocumentData["typeOfDocument"],
    public readonly description: DocumentData["description"],
    public readonly documentNumber: DocumentData["documentNumber"],
    public readonly dateOfEmission: DocumentData["dateOfEmission"] | undefined,
    public readonly totalDocumentAmount: DocumentData["totalDocumentAmount"],
    public readonly aIDFNumber: DocumentData["aIDFNumber"],
    public readonly year: DocumentData["year"]
  ) {}

  static from(documentData: DocumentData) {
    return new DocumentDataDto(
      documentData.id,
      documentData.typeOfDocument,
      documentData.description,
      documentData.documentNumber,
      documentData.dateOfEmission,
      documentData.totalDocumentAmount,
      documentData.aIDFNumber,
      documentData.year
    );
  }
}
