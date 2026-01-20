import type { IUserEnableRepository, UserEnableRepositoryCreateInput } from "@ext/domain";

export class CreateUserEnableUseCase {
  constructor(private readonly repo: IUserEnableRepository) {}

  async execute(input: UserEnableRepositoryCreateInput) {
    const userEnable = await this.repo.create(input);
    return { id: userEnable.id };
  }
}
