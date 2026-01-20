import type { IBankDataRepository } from "@ext/domain";
import { BankDataDto } from "../../dtos/bank-data.dto.js";

export class GetBankDataUseCase {
  constructor(private readonly repo: IBankDataRepository) {}

  async execute(id: string) {
    const bankData = await this.repo.getById(id);
    if (!bankData) return null;
    return BankDataDto.from(bankData);
  }
}
