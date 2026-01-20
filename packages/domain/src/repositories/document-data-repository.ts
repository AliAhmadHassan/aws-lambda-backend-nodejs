import type { DocumentData, DocumentDataId } from "../entities/document-data.js";
import { TypeOfDocument } from "../enums/type-of-document.enum.js";

export type DocumentDataRepositoryCreateInput = {
  typeOfDocument: TypeOfDocument;
  description: string;
  documentNumber: string;
  dateOfEmission?: Date;
  totalDocumentAmount: number;
  aIDFNumber: string;
  year: number;
};

export interface IDocumentDataRepository {
  create(input: DocumentDataRepositoryCreateInput): Promise<DocumentData>;
  update(id: DocumentDataId, input: Partial<DocumentDataRepositoryCreateInput>): Promise<DocumentData>;
  delete(id: DocumentDataId): Promise<void>;
  getById(id: DocumentDataId): Promise<DocumentData | null>;
  list(take?: number, skip?: number): Promise<DocumentData[]>;
}
