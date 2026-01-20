import type { IUserEnableRepository, UserEnableRepositoryCreateInput } from "@ext/domain";

export class UpdateUserEnableUseCase {
  constructor(private readonly repo: IUserEnableRepository) {}

  async execute(id: string, input: Partial<UserEnableRepositoryCreateInput>) {
    return this.repo.update(id, input);
  }
}
