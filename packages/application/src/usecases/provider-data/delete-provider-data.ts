import type { IProviderDataRepository } from "@ext/domain";

export class DeleteProviderDataUseCase {
  constructor(private readonly repo: IProviderDataRepository) {}

  async execute(id: string) {
    await this.repo.delete(id);
  }
}
