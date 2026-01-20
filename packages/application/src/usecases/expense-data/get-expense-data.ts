import type { IExpenseDataRepository } from "@ext/domain";
import { ExpenseDataDto } from "../../dtos/expense-data.dto.js";

export class GetExpenseDataUseCase {
  constructor(private readonly repo: IExpenseDataRepository) {}

  async execute(id: string) {
    const expenseData = await this.repo.getById(id);
    if (!expenseData) return null;
    return ExpenseDataDto.from(expenseData);
  }
}
