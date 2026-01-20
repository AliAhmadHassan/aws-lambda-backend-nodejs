import type { PresidentRepositoryCreateInput, IPresidentRepository } from "@ext/domain";

export class CreatePresidentUseCase {
  constructor(private readonly repo: IPresidentRepository) {}

  async execute(input: PresidentRepositoryCreateInput) {
    const president = await this.repo.create(input);
    return { id: president.id };
  }
}
