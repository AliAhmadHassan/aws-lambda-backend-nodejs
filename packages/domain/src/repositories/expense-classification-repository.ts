import type { ExpenseClassification, ExpenseClassificationId } from "../entities/expense-classification.js";

export type ExpenseClassificationRepositoryCreateInput = {
  expenseDescription: string;
  sPCAExpenseDescription: string;
  expenseValue: number;
};

export interface IExpenseClassificationRepository {
  create(input: ExpenseClassificationRepositoryCreateInput): Promise<ExpenseClassification>;
  update(id: ExpenseClassificationId, input: Partial<ExpenseClassificationRepositoryCreateInput>): Promise<ExpenseClassification>;
  delete(id: ExpenseClassificationId): Promise<void>;
  getById(id: ExpenseClassificationId): Promise<ExpenseClassification | null>;
  list(take?: number, skip?: number): Promise<ExpenseClassification[]>;
}
