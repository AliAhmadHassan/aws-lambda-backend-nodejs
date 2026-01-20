import type { Login } from "@ext/domain";

export class LoginDto {
  constructor(
    public readonly id: Login["id"],
    public readonly userName: Login["userName"],
    public readonly password: Login["password"]
  ) {}

  static from(login: Login) {
    return new LoginDto(login.id, login.userName, login.password);
  }
}
