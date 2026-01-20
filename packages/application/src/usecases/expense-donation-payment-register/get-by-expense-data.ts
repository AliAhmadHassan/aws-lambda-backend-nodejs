import type { IExpenseDonationPaymentRegisterRepository } from "@ext/domain";
import { ExpenseDonationPaymentRegisterDto } from "../../dtos/expense-donation-payment-register.dto.js";

export class GetExpenseDonationPaymentRegisterByExpenseDataUseCase {
  constructor(private readonly repo: IExpenseDonationPaymentRegisterRepository) {}

  async execute(expenseDataId: string) {
    const entity = await this.repo.getByExpenseDataId(expenseDataId);
    if (!entity) return null;
    return ExpenseDonationPaymentRegisterDto.from(entity);
  }
}
