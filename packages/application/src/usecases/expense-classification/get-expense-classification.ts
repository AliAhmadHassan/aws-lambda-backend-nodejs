import type { IExpenseClassificationRepository } from "@ext/domain";
import { ExpenseClassificationDto } from "../../dtos/expense-classification.dto.js";

export class GetExpenseClassificationUseCase {
  constructor(private readonly repo: IExpenseClassificationRepository) {}

  async execute(id: string) {
    const expenseClassification = await this.repo.getById(id);
    if (!expenseClassification) return null;
    return ExpenseClassificationDto.from(expenseClassification);
  }
}
