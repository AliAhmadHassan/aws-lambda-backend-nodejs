import type { ILoteRepository } from "@ext/domain";

export class DeleteLoteUseCase {
  constructor(private readonly repo: ILoteRepository) {}

  async execute(id: string) {
    await this.repo.delete(id);
  }
}
