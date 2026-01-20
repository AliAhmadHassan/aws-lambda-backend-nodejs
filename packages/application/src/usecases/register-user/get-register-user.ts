import type { IRegisterUserRepository } from "@ext/domain";
import { RegisterUserDto } from "../../dtos/register-user.dto.js";

export class GetRegisterUserUseCase {
  constructor(private readonly repo: IRegisterUserRepository) {}

  async execute(id: string) {
    const registerUser = await this.repo.getById(id);
    if (!registerUser) return null;
    return RegisterUserDto.from(registerUser);
  }
}
