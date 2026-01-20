import type { Cost, CostId } from "../entities/cost.js";
import type { BankDataId } from "../entities/bank-data.js";

export type CostRepositoryCreateInput = {
  bankId: BankDataId;
  accountType: string;
};

export interface ICostRepository {
  create(input: CostRepositoryCreateInput): Promise<Cost>;
  update(id: CostId, input: Partial<CostRepositoryCreateInput>): Promise<Cost>;
  delete(id: CostId): Promise<void>;
  getById(id: CostId): Promise<Cost | null>;
  list(take?: number, skip?: number): Promise<Cost[]>;
  listByBankId(bankId: BankDataId, take?: number, skip?: number): Promise<Cost[]>;
}
