import type { IRegisterUserRepository } from "@ext/domain";
import { RegisterUserDto } from "../../dtos/register-user.dto.js";

export class ListRegisterUsersUseCase {
  constructor(private readonly repo: IRegisterUserRepository) {}

  async execute(take?: number, skip?: number) {
    const registerUsers = await this.repo.list(take, skip);
    return registerUsers.map(RegisterUserDto.from);
  }
}
