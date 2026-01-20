import type { IExpenseDataRepository } from "@ext/domain";
import { ExpenseDataDto } from "../../dtos/expense-data.dto.js";

export class ListExpenseDataUseCase {
  constructor(private readonly repo: IExpenseDataRepository) {}

  async execute(take?: number, skip?: number) {
    const expenseDataCollection = await this.repo.list(take, skip);
    return expenseDataCollection.map(ExpenseDataDto.from);
  }
}
