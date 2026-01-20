import type { IExpenseDonationPaymentRegisterRepository } from "@ext/domain";
import { ExpenseDonationPaymentRegisterDto } from "../../dtos/expense-donation-payment-register.dto.js";

export class ListExpenseDonationPaymentRegisterUseCase {
  constructor(private readonly repo: IExpenseDonationPaymentRegisterRepository) {}

  async execute(take?: number, skip?: number) {
    const entries = await this.repo.list(take, skip);
    return entries.map(ExpenseDonationPaymentRegisterDto.from);
  }
}
