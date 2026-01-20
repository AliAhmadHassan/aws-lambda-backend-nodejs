import type { IPresidentRepository } from "@ext/domain";

export class DeletePresidentUseCase {
  constructor(private readonly repo: IPresidentRepository) {}

  async execute(id: string) {
    await this.repo.delete(id);
  }
}
