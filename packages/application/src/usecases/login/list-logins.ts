import type { ILoginRepository } from "@ext/domain";
import { LoginDto } from "../../dtos/login.dto.js";

export class ListLoginsUseCase {
  constructor(private readonly repo: ILoginRepository) {}

  async execute(take?: number, skip?: number) {
    const logins = await this.repo.list(take, skip);
    return logins.map(LoginDto.from);
  }
}
