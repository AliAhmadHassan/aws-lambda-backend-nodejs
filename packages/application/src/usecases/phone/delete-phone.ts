import type { IPhoneRepository } from "@ext/domain";

export class DeletePhoneUseCase {
  constructor(private readonly repo: IPhoneRepository) {}

  async execute(id: string) {
    await this.repo.delete(id);
  }
}
