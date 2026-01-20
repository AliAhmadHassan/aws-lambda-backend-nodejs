import type { PresidentRepositoryCreateInput, IPresidentRepository } from "@ext/domain";

export class UpdatePresidentUseCase {
  constructor(private readonly repo: IPresidentRepository) {}

  async execute(id: string, input: Partial<PresidentRepositoryCreateInput>) {
    return this.repo.update(id, input);
  }
}
