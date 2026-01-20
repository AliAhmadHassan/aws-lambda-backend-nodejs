import { TypeOfRPA } from "../enums/type-of-rpa.enum.js";
import { LoginId } from "./login.js";

export type LoteId = string;

export class Lote {
  constructor(
    public readonly id: LoteId,
    public clientId: string,
    public loginId: LoginId,
    public typeOfRPA: TypeOfRPA,
    public createdAt: Date,
    public updatedAt: Date | undefined
  ) {}
}
