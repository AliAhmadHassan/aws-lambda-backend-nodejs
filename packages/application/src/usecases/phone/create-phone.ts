import type { PhoneRepositoryCreateInput, IPhoneRepository } from "@ext/domain";

export class CreatePhoneUseCase {
  constructor(private readonly repo: IPhoneRepository) {}

  async execute(input: PhoneRepositoryCreateInput) {
    const phone = await this.repo.create(input);
    return { id: phone.id };
  }
}
