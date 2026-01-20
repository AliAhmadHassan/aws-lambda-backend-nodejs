import type { IBankDataRepository } from "@ext/domain";

export class DeleteBankDataUseCase {
  constructor(private readonly repo: IBankDataRepository) {}

  async execute(id: string) {
    await this.repo.delete(id);
  }
}
