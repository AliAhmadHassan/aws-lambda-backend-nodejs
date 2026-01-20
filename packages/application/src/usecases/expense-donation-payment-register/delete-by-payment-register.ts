import type { IExpenseDonationPaymentRegisterRepository } from "@ext/domain";

export class DeleteExpenseDonationPaymentRegisterByPaymentRegisterUseCase {
  constructor(private readonly repo: IExpenseDonationPaymentRegisterRepository) {}

  async execute(paymentRegisterId: string) {
    await this.repo.deleteByPaymentRegisterId(paymentRegisterId);
  }
}
