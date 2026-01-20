import type { BankData, BankDataId } from "../entities/bank-data.js";

export type BankDataRepositoryCreateInput = {
  bankAccount?: string;
  bankStatementDocumentNumber?: string;
  bank?: string;
  agency: number;
  agencyDigit: number;
  currentAccount: number;
  currentAccountDigit: number;
};

export interface IBankDataRepository {
  create(input: BankDataRepositoryCreateInput): Promise<BankData>;
  update(id: BankDataId, input: Partial<BankDataRepositoryCreateInput>): Promise<BankData>;
  delete(id: BankDataId): Promise<void>;
  getById(id: BankDataId): Promise<BankData | null>;
  list(take?: number, skip?: number): Promise<BankData[]>;
}
