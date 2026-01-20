import type { IPaymentRegisterRepository } from "@ext/domain";
import { PaymentRegisterDto } from "../../dtos/payment-register.dto.js";

export class ListPaymentRegisterByBankUseCase {
  constructor(private readonly repo: IPaymentRegisterRepository) {}

  async execute(bankDataId: string, take?: number, skip?: number) {
    const entries = await this.repo.listByBankDataId(bankDataId, take, skip);
    return entries.map(PaymentRegisterDto.from);
  }
}
