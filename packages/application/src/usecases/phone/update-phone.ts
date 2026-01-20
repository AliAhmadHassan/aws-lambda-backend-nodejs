import type { PhoneRepositoryCreateInput, IPhoneRepository } from "@ext/domain";

export class UpdatePhoneUseCase {
  constructor(private readonly repo: IPhoneRepository) {}

  async execute(id: string, input: Partial<PhoneRepositoryCreateInput>) {
    return this.repo.update(id, input);
  }
}
