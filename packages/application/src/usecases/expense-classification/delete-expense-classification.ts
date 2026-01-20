import type { IExpenseClassificationRepository } from "@ext/domain";

export class DeleteExpenseClassificationUseCase {
  constructor(private readonly repo: IExpenseClassificationRepository) {}

  async execute(id: string) {
    await this.repo.delete(id);
  }
}
