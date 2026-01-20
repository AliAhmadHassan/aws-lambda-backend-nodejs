import type { ExpenseDetailRepositoryCreateInput, IExpenseDetailRepository } from "@ext/domain";

export class UpdateExpenseDetailUseCase {
  constructor(private readonly repo: IExpenseDetailRepository) {}

  async execute(id: string, input: Partial<ExpenseDetailRepositoryCreateInput>) {
    return this.repo.update(id, input);
  }
}
