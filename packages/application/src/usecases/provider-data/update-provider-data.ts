import type { ProviderDataRepositoryCreateInput, IProviderDataRepository } from "@ext/domain";

export class UpdateProviderDataUseCase {
  constructor(private readonly repo: IProviderDataRepository) {}

  async execute(id: string, input: Partial<ProviderDataRepositoryCreateInput>) {
    return this.repo.update(id, input);
  }
}
