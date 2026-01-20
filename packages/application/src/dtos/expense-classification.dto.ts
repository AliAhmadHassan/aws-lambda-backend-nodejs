import type { ExpenseClassification } from "@ext/domain";

export class ExpenseClassificationDto {
  constructor(
    public readonly id: ExpenseClassification["id"],
    public readonly expenseDescription: ExpenseClassification["expenseDescription"],
    public readonly sPCAExpenseDescription: ExpenseClassification["sPCAExpenseDescription"],
    public readonly expenseValue: ExpenseClassification["expenseValue"]
  ) {}

  static from(expenseClassification: ExpenseClassification) {
    return new ExpenseClassificationDto(
      expenseClassification.id,
      expenseClassification.expenseDescription,
      expenseClassification.sPCAExpenseDescription,
      expenseClassification.expenseValue
    );
  }
}
