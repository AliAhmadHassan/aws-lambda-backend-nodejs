import type { ExpenseClassificationRepositoryCreateInput, IExpenseClassificationRepository } from "@ext/domain";

export class UpdateExpenseClassificationUseCase {
  constructor(private readonly repo: IExpenseClassificationRepository) {}

  async execute(id: string, input: Partial<ExpenseClassificationRepositoryCreateInput>) {
    return this.repo.update(id, input);
  }
}
