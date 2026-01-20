import type { IUserEnableRepository } from "@ext/domain";
import { UserEnableDto } from "../../dtos/user-enable.dto.js";

export class ListUserEnablesByLoteUseCase {
  constructor(private readonly repo: IUserEnableRepository) {}

  async execute(loteId: string, take?: number, skip?: number) {
    const userEnables = await this.repo.listByLoteId(loteId, take, skip);
    return userEnables.map(UserEnableDto.from);
  }
}
