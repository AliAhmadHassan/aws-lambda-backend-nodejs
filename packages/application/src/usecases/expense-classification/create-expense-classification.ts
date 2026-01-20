import type { ExpenseClassificationRepositoryCreateInput, IExpenseClassificationRepository } from "@ext/domain";

export class CreateExpenseClassificationUseCase {
  constructor(private readonly repo: IExpenseClassificationRepository) {}

  async execute(input: ExpenseClassificationRepositoryCreateInput) {
    const expenseClassification = await this.repo.create(input);
    return { id: expenseClassification.id };
  }
}
