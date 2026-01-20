import type { PaymentRegisterRepositoryCreateInput, IPaymentRegisterRepository } from "@ext/domain";

export class CreatePaymentRegisterUseCase {
  constructor(private readonly repo: IPaymentRegisterRepository) {}

  async execute(input: PaymentRegisterRepositoryCreateInput) {
    const register = await this.repo.create(input);
    return { id: register.id };
  }
}
