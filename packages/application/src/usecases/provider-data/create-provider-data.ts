import type { ProviderDataRepositoryCreateInput, IProviderDataRepository } from "@ext/domain";

export class CreateProviderDataUseCase {
  constructor(private readonly repo: IProviderDataRepository) {}

  async execute(input: ProviderDataRepositoryCreateInput) {
    const providerData = await this.repo.create(input);
    return { id: providerData.id };
  }
}
