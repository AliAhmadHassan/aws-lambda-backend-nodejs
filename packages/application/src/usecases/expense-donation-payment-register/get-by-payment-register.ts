import type { IExpenseDonationPaymentRegisterRepository } from "@ext/domain";
import { ExpenseDonationPaymentRegisterDto } from "../../dtos/expense-donation-payment-register.dto.js";

export class GetExpenseDonationPaymentRegisterByPaymentRegisterUseCase {
  constructor(private readonly repo: IExpenseDonationPaymentRegisterRepository) {}

  async execute(paymentRegisterId: string) {
    const entity = await this.repo.getByPaymentRegisterId(paymentRegisterId);
    if (!entity) return null;
    return ExpenseDonationPaymentRegisterDto.from(entity);
  }
}
