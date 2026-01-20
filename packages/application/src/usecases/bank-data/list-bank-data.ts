import type { IBankDataRepository } from "@ext/domain";
import { BankDataDto } from "../../dtos/bank-data.dto.js";

export class ListBankDataUseCase {
  constructor(private readonly repo: IBankDataRepository) {}

  async execute(take?: number, skip?: number) {
    const bankDataCollection = await this.repo.list(take, skip);
    return bankDataCollection.map(BankDataDto.from);
  }
}
