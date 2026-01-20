import type { IPaymentRegisterRepository } from "@ext/domain";
import { PaymentRegisterDto } from "../../dtos/payment-register.dto.js";

export class ListPaymentRegisterUseCase {
  constructor(private readonly repo: IPaymentRegisterRepository) {}

  async execute(take?: number, skip?: number) {
    const entries = await this.repo.list(take, skip);
    return entries.map(PaymentRegisterDto.from);
  }
}
