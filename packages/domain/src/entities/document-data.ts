import { TypeOfDocument } from "../enums/type-of-document.enum.js";

export type DocumentDataId = string;

export class DocumentData{
    constructor(
        public readonly id: DocumentDataId,
        public typeOfDocument: TypeOfDocument,
        public description: string,
        public documentNumber: string,
        public dateOfEmission: Date | undefined,
        public totalDocumentAmount: number,
        public aIDFNumber: string,
        public year: number
    ){}
}