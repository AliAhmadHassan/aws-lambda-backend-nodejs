import type { BankDataRepositoryCreateInput, IBankDataRepository } from "@ext/domain";

export class UpdateBankDataUseCase {
  constructor(private readonly repo: IBankDataRepository) {}

  async execute(id: string, input: Partial<BankDataRepositoryCreateInput>) {
    return this.repo.update(id, input);
  }
}
