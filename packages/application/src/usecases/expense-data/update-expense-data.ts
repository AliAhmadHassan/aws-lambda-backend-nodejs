import type { ExpenseDataRepositoryCreateInput, IExpenseDataRepository } from "@ext/domain";

export class UpdateExpenseDataUseCase {
  constructor(private readonly repo: IExpenseDataRepository) {}

  async execute(id: string, input: Partial<ExpenseDataRepositoryCreateInput>) {
    return this.repo.update(id, input);
  }
}
