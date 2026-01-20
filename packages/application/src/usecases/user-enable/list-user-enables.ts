import type { IUserEnableRepository } from "@ext/domain";
import { UserEnableDto } from "../../dtos/user-enable.dto.js";

export class ListUserEnablesUseCase {
  constructor(private readonly repo: IUserEnableRepository) {}

  async execute(take?: number, skip?: number) {
    const userEnables = await this.repo.list(take, skip);
    return userEnables.map(UserEnableDto.from);
  }
}
