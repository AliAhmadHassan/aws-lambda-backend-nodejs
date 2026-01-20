import type { ILoginRepository } from "@ext/domain";
import { LoginDto } from "../../dtos/login.dto.js";

export class GetLoginUseCase {
  constructor(private readonly repo: ILoginRepository) {}

  async execute(id: string) {
    const login = await this.repo.getById(id);
    if (!login) return null;
    return LoginDto.from(login);
  }
}
