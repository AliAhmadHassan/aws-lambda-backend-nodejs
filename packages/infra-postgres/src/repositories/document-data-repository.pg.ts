import type {
  DocumentDataId,
  DocumentDataRepositoryCreateInput,
  IDocumentDataRepository,
} from "@ext/domain";
import { DocumentData, TypeOfDocument } from "@ext/domain";
import type { DocumentData as DocumentDataModel } from "@prisma/client";
import { prisma } from "../prisma/client.js";

export class DocumentDataRepositoryPg implements IDocumentDataRepository {
  async create(
    input: DocumentDataRepositoryCreateInput,
  ): Promise<DocumentData> {
    const row = await prisma.documentData.create({ data: input });
    return this.toEntity(row);
  }

  async update(
    id: DocumentDataId,
    input: Partial<DocumentDataRepositoryCreateInput>,
  ): Promise<DocumentData> {
    const row = await prisma.documentData.update({
      where: { id },
      data: input,
    });
    return this.toEntity(row);
  }

  async delete(id: DocumentDataId): Promise<void> {
    await prisma.documentData.delete({ where: { id } });
  }

  async getById(id: DocumentDataId): Promise<DocumentData | null> {
    const row = await prisma.documentData.findUnique({ where: { id } });
    return row ? this.toEntity(row) : null;
  }

  async list(take = 50, skip = 0): Promise<DocumentData[]> {
    const rows = await prisma.documentData.findMany({
      take,
      skip,
      orderBy: { createdAt: "desc" },
    });
    return rows.map((row) => this.toEntity(row));
  }

  private toEntity(row: DocumentDataModel): DocumentData {
    return new DocumentData(
      row.id,
      row.typeOfDocument as TypeOfDocument,
      row.description,
      row.documentNumber,
      row.dateOfEmission ?? undefined,
      row.totalDocumentAmount,
      row.aIDFNumber,
      row.year,
    );
  }
}
