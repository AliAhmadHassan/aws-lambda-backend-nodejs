import type { ExpenseData } from "@ext/domain";

export class ExpenseDataDto {
  constructor(
    public readonly id: ExpenseData["id"],
    public readonly loteId: ExpenseData["loteId"],
    public readonly externalId: ExpenseData["externalId"],
    public readonly presidentId: ExpenseData["presidentId"],
    public readonly accountant: ExpenseData["accountant"],
    public readonly accountantYear: ExpenseData["accountantYear"],
    public readonly receipt: ExpenseData["receipt"],
    public readonly documentDataId: ExpenseData["documentDataId"],
    public readonly expenseCostId: ExpenseData["expenseCostId"],
    public readonly providerDataId: ExpenseData["providerDataId"],
    public readonly expenseClassificationId: ExpenseData["expenseClassificationId"]
  ) {}

  static from(expenseData: ExpenseData) {
    return new ExpenseDataDto(
      expenseData.id,
      expenseData.loteId,
      expenseData.externalId,
      expenseData.presidentId,
      expenseData.accountant,
      expenseData.accountantYear,
      expenseData.receipt,
      expenseData.documentDataId,
      expenseData.expenseCostId,
      expenseData.providerDataId,
      expenseData.expenseClassificationId
    );
  }
}
