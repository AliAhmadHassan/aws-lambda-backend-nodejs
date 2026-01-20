import type { IExpenseDetailRepository } from "@ext/domain";
import { ExpenseDetailDto } from "../../dtos/expense-detail.dto.js";

export class ListExpenseDetailByExpenseClassificationUseCase {
  constructor(private readonly repo: IExpenseDetailRepository) {}

  async execute(expenseClassificationId: string, take?: number, skip?: number) {
    const details = await this.repo.listByExpenseClassificationId(expenseClassificationId, take, skip);
    return details.map(ExpenseDetailDto.from);
  }
}
