import type { PaymentRegisterRepositoryCreateInput, IPaymentRegisterRepository } from "@ext/domain";

export class UpdatePaymentRegisterUseCase {
  constructor(private readonly repo: IPaymentRegisterRepository) {}

  async execute(id: string, input: Partial<PaymentRegisterRepositoryCreateInput>) {
    return this.repo.update(id, input);
  }
}
