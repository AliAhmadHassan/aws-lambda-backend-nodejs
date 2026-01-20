import type { IUserEnableRepository } from "@ext/domain";

export class DeleteUserEnableUseCase {
  constructor(private readonly repo: IUserEnableRepository) {}

  async execute(id: string) {
    await this.repo.delete(id);
  }
}
