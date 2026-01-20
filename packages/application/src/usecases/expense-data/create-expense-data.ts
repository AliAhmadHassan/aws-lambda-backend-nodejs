import type { ExpenseDataRepositoryCreateInput, IExpenseDataRepository } from "@ext/domain";

export class CreateExpenseDataUseCase {
  constructor(private readonly repo: IExpenseDataRepository) {}

  async execute(input: ExpenseDataRepositoryCreateInput) {
    const expenseData = await this.repo.create(input);
    return { id: expenseData.id };
  }
}
