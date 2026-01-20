import type { IRegisterUserRepository } from "@ext/domain";
import { RegisterUserDto } from "../../dtos/register-user.dto.js";

export class ListRegisterUsersByLoteUseCase {
  constructor(private readonly repo: IRegisterUserRepository) {}

  async execute(loteId: string, take?: number, skip?: number) {
    const registerUsers = await this.repo.listByLoteId(loteId, take, skip);
    return registerUsers.map(RegisterUserDto.from);
  }
}
