import type { IExpenseDetailRepository } from "@ext/domain";

export class DeleteExpenseDetailUseCase {
  constructor(private readonly repo: IExpenseDetailRepository) {}

  async execute(id: string) {
    await this.repo.delete(id);
  }
}
