import type { BankDataRepositoryCreateInput, IBankDataRepository } from "@ext/domain";

export class CreateBankDataUseCase {
  constructor(private readonly repo: IBankDataRepository) {}

  async execute(input: BankDataRepositoryCreateInput) {
    const bankData = await this.repo.create(input);
    return { id: bankData.id };
  }
}
