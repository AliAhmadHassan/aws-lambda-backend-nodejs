import type { ExpenseData, ExpenseDataId } from "../entities/expense-data.js";
import type { LoteId } from "../entities/lote.js";
import type { PresidentId } from "../entities/president.js";
import type { DocumentDataId } from "../entities/document-data.js";
import type { CostId } from "../entities/cost.js";
import type { ProviderDataId } from "../entities/provider-data.js";
import type { ExpenseClassificationId } from "../entities/expense-classification.js";

export type ExpenseDataRepositoryCreateInput = {
  loteId: LoteId;
  externalId: number;
  presidentId: PresidentId;
  accountant: string;
  accountantYear: number;
  receipt: string;
  documentDataId: DocumentDataId;
  expenseCostId: CostId;
  providerDataId: ProviderDataId;
  expenseClassificationId: ExpenseClassificationId;
};

export interface IExpenseDataRepository {
  create(input: ExpenseDataRepositoryCreateInput): Promise<ExpenseData>;
  update(id: ExpenseDataId, input: Partial<ExpenseDataRepositoryCreateInput>): Promise<ExpenseData>;
  delete(id: ExpenseDataId): Promise<void>;
  getById(id: ExpenseDataId): Promise<ExpenseData | null>;
  list(take?: number, skip?: number): Promise<ExpenseData[]>;
  listByLoteId(loteId: LoteId, take?: number, skip?: number): Promise<ExpenseData[]>;
}
