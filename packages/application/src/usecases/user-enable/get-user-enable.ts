import type { IUserEnableRepository } from "@ext/domain";
import { UserEnableDto } from "../../dtos/user-enable.dto.js";

export class GetUserEnableUseCase {
  constructor(private readonly repo: IUserEnableRepository) {}

  async execute(id: string) {
    const userEnable = await this.repo.getById(id);
    if (!userEnable) return null;
    return UserEnableDto.from(userEnable);
  }
}
