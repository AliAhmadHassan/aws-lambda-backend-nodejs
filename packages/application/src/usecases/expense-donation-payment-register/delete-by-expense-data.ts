import type { IExpenseDonationPaymentRegisterRepository } from "@ext/domain";

export class DeleteExpenseDonationPaymentRegisterByExpenseDataUseCase {
  constructor(private readonly repo: IExpenseDonationPaymentRegisterRepository) {}

  async execute(expenseDataId: string) {
    await this.repo.deleteByExpenseDataId(expenseDataId);
  }
}
