import type { IPaymentRegisterRepository } from "@ext/domain";
import { PaymentRegisterDto } from "../../dtos/payment-register.dto.js";

export class GetPaymentRegisterUseCase {
  constructor(private readonly repo: IPaymentRegisterRepository) {}

  async execute(id: string) {
    const register = await this.repo.getById(id);
    if (!register) return null;
    return PaymentRegisterDto.from(register);
  }
}
