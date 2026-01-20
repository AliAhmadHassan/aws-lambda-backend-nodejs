import type { IExpenseDetailRepository } from "@ext/domain";
import { ExpenseDetailDto } from "../../dtos/expense-detail.dto.js";

export class GetExpenseDetailUseCase {
  constructor(private readonly repo: IExpenseDetailRepository) {}

  async execute(id: string) {
    const detail = await this.repo.getById(id);
    if (!detail) return null;
    return ExpenseDetailDto.from(detail);
  }
}
