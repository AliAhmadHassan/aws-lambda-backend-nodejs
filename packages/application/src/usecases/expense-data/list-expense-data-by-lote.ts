import type { IExpenseDataRepository } from "@ext/domain";
import { ExpenseDataDto } from "../../dtos/expense-data.dto.js";

export class ListExpenseDataByLoteUseCase {
  constructor(private readonly repo: IExpenseDataRepository) {}

  async execute(loteId: string, take?: number, skip?: number) {
    const costCollection = await this.repo.listByLoteId(loteId, take, skip);
    return costCollection.map(ExpenseDataDto.from);
  }
}
