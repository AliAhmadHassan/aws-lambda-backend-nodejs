import { CostId } from "./cost.js";
import { DocumentDataId } from "./document-data.js";
import { ExpenseClassificationId } from "./expense-classification.js";
import { LoteId } from "./lote.js";
import { PresidentId } from "./president.js";
import { ProviderDataId } from "./provider-data.js";

export type DonationDataId = string;

export  class DonationData{
    constructor(
        public readonly id: DonationDataId,
        public loteId: LoteId,
        public externalId:  number,
        public presidentId: PresidentId,
        public accountant: string,
        public accountantYear: number,
        public receipt: string,
        public documentDataId: DocumentDataId,
        public donationCostId: CostId,
        public providerDataId: ProviderDataId,
        public expenseClassificationId: ExpenseClassificationId
    ){}
}
