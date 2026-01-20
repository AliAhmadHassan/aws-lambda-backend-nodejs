import type { IOriginatingRepository } from "@ext/domain";

export class DeleteOriginatingUseCase {
  constructor(private readonly repo: IOriginatingRepository) {}

  async execute(id: string) {
    await this.repo.delete(id);
  }
}
