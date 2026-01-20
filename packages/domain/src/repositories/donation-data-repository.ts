import type { DonationData, DonationDataId } from "../entities/donation-data.js";
import type { LoteId } from "../entities/lote.js";
import type { PresidentId } from "../entities/president.js";
import type { DocumentDataId } from "../entities/document-data.js";
import type { CostId } from "../entities/cost.js";
import type { ProviderDataId } from "../entities/provider-data.js";
import type { ExpenseClassificationId } from "../entities/expense-classification.js";

export type DonationDataRepositoryCreateInput = {
  loteId: LoteId;
  externalId: number;
  presidentId: PresidentId;
  accountant: string;
  accountantYear: number;
  receipt: string;
  documentDataId: DocumentDataId;
  donationCostId: CostId;
  providerDataId: ProviderDataId;
  expenseClassificationId: ExpenseClassificationId;
};

export interface IDonationDataRepository {
  create(input: DonationDataRepositoryCreateInput): Promise<DonationData>;
  update(id: DonationDataId, input: Partial<DonationDataRepositoryCreateInput>): Promise<DonationData>;
  delete(id: DonationDataId): Promise<void>;
  getById(id: DonationDataId): Promise<DonationData | null>;
  list(take?: number, skip?: number): Promise<DonationData[]>;
  listByLoteId(loteId: LoteId, take?: number, skip?: number): Promise<DonationData[]>;
}
