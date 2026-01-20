import { DocumentDataId } from "./document-data.js";
import { ExpenseClassificationId } from "./expense-classification.js";
import { CostId } from "./cost.js";
import { PresidentId } from "./president.js";
import { ProviderDataId } from "./provider-data.js";
import { LoteId } from "./lote.js";

export type ExpenseDataId = string;

export class ExpenseData{
    constructor(
        public readonly id: ExpenseDataId,
        public loteId: LoteId,
        public externalId: number,
        public presidentId: PresidentId,
        public accountant: string,
        public accountantYear: number,
        public receipt: string,
        public documentDataId: DocumentDataId,
        public expenseCostId: CostId,
        public providerDataId: ProviderDataId,
        public expenseClassificationId: ExpenseClassificationId
    ) {}
}