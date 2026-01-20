import type { ExpenseDetailRepositoryCreateInput, IExpenseDetailRepository } from "@ext/domain";

export class CreateExpenseDetailUseCase {
  constructor(private readonly repo: IExpenseDetailRepository) {}

  async execute(input: ExpenseDetailRepositoryCreateInput) {
    const expenseDetail = await this.repo.create(input);
    return { id: expenseDetail.id };
  }
}
