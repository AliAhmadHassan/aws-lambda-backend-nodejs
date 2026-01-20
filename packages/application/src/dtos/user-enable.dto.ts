import type { UserEnable } from "@ext/domain";

export class UserEnableDto {
  constructor(
    public readonly id: UserEnable["id"],
    public readonly loteId: UserEnable["loteId"],
    public readonly exercise: UserEnable["exercise"],
    public readonly presidentId: UserEnable["presidentId"],
    public readonly partyId: UserEnable["partyId"],
    public readonly sSN: UserEnable["sSN"],
    public readonly voterId: UserEnable["voterId"],
    public readonly name: UserEnable["name"],
    public readonly profile: UserEnable["profile"],
    public readonly activateKey: UserEnable["activateKey"],
    public readonly oldPassword: UserEnable["oldPassword"],
    public readonly newPassword: UserEnable["newPassword"],
    public readonly email: UserEnable["email"],
    public readonly alternativeEmail: UserEnable["alternativeEmail"],
    public readonly dOB: UserEnable["dOB"],
    public readonly addressId: UserEnable["addressId"],
    public readonly phoneId: UserEnable["phoneId"],
    public readonly pDFPath: UserEnable["pDFPath"]
  ) {}

  static from(userEnable: UserEnable) {
    return new UserEnableDto(
      userEnable.id,
      userEnable.loteId,
      userEnable.exercise,
      userEnable.presidentId,
      userEnable.partyId,
      userEnable.sSN,
      userEnable.voterId,
      userEnable.name,
      userEnable.profile,
      userEnable.activateKey,
      userEnable.oldPassword,
      userEnable.newPassword,
      userEnable.email,
      userEnable.alternativeEmail,
      userEnable.dOB,
      userEnable.addressId,
      userEnable.phoneId,
      userEnable.pDFPath
    );
  }
}
