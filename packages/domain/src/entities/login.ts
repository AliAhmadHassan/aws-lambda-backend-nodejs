export type LoginId = string;

export class Login {
  constructor(
    public readonly id: LoginId,
    public userName: string,
    public password: string,
    public createdAt: Date,
    public updatedAt: Date | undefined
  ) {}
}
