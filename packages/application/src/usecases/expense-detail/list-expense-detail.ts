import type { IExpenseDetailRepository } from "@ext/domain";
import { ExpenseDetailDto } from "../../dtos/expense-detail.dto.js";

export class ListExpenseDetailUseCase {
  constructor(private readonly repo: IExpenseDetailRepository) {}

  async execute(take?: number, skip?: number) {
    const details = await this.repo.list(take, skip);
    return details.map(ExpenseDetailDto.from);
  }
}
