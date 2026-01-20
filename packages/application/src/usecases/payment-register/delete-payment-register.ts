import type { IPaymentRegisterRepository } from "@ext/domain";

export class DeletePaymentRegisterUseCase {
  constructor(private readonly repo: IPaymentRegisterRepository) {}

  async execute(id: string) {
    await this.repo.delete(id);
  }
}
