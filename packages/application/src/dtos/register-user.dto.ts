import type { RegisterUser } from "@ext/domain";

export class RegisterUserDto {
  constructor(
    public readonly id: RegisterUser["id"],
    public readonly loteId: RegisterUser["loteId"],
    public readonly year: RegisterUser["year"],
    public readonly accountabilityPeriodFrom: RegisterUser["accountabilityPeriodFrom"],
    public readonly accountabilityPeriodTo: RegisterUser["accountabilityPeriodTo"],
    public readonly email: RegisterUser["email"],
    public readonly password: RegisterUser["password"],
    public readonly partyId: RegisterUser["partyId"],
    public readonly presidentId: RegisterUser["presidentId"]
  ) {}

  static from(registerUser: RegisterUser) {
    return new RegisterUserDto(
      registerUser.id,
      registerUser.loteId,
      registerUser.year,
      registerUser.accountabilityPeriodFrom,
      registerUser.accountabilityPeriodTo,
      registerUser.email,
      registerUser.password,
      registerUser.partyId,
      registerUser.presidentId
    );
  }
}
