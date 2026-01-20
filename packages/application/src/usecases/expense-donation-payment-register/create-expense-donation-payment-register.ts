import type { ExpenseDonationPaymentRegisterRepositoryCreateInput, IExpenseDonationPaymentRegisterRepository } from "@ext/domain";

export class CreateExpenseDonationPaymentRegisterUseCase {
  constructor(private readonly repo: IExpenseDonationPaymentRegisterRepository) {}

  async execute(input: ExpenseDonationPaymentRegisterRepositoryCreateInput) {
    const entity = await this.repo.create(input);
    return {
      expenseDataId: entity.expenseDataId,
      donationDataId: entity.donationDataId,
      paymentRegisterId: entity.paymentRegisterId
    };
  }
}
