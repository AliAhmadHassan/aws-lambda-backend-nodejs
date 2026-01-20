import type { ExpenseDetail, ExpenseDetailId } from "../entities/expense-detail.js";
import type { ExpenseClassificationId } from "../entities/expense-classification.js";

export type ExpenseDetailRepositoryCreateInput = {
  shortDescription: string;
  beneficiarysName: string;
  positionPoliticalParty: string;
  vehicleLicensePlate: string;
  quantity: number;
  itemValue: number;
  finality: string;
  fillBeneficiary: boolean;
  fillFinality: boolean;
  fillQuantity: boolean;
  expenseClassificationId: ExpenseClassificationId;
};

export interface IExpenseDetailRepository {
  create(input: ExpenseDetailRepositoryCreateInput): Promise<ExpenseDetail>;
  update(id: ExpenseDetailId, input: Partial<ExpenseDetailRepositoryCreateInput>): Promise<ExpenseDetail>;
  delete(id: ExpenseDetailId): Promise<void>;
  getById(id: ExpenseDetailId): Promise<ExpenseDetail | null>;
  list(take?: number, skip?: number): Promise<ExpenseDetail[]>;
  listByExpenseClassificationId(expenseClassificationId: ExpenseClassificationId, take?: number, skip?: number): Promise<ExpenseDetail[]>;
}
