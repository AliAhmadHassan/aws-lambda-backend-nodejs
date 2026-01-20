import type { IExpenseDataRepository } from "@ext/domain";

export class DeleteExpenseDataUseCase {
  constructor(private readonly repo: IExpenseDataRepository) {}

  async execute(id: string) {
    await this.repo.delete(id);
  }
}
