import type { IExpenseClassificationRepository } from "@ext/domain";
import { ExpenseClassificationDto } from "../../dtos/expense-classification.dto.js";

export class ListExpenseClassificationsUseCase {
  constructor(private readonly repo: IExpenseClassificationRepository) {}

  async execute(take?: number, skip?: number) {
    const items = await this.repo.list(take, skip);
    return items.map(ExpenseClassificationDto.from);
  }
}
