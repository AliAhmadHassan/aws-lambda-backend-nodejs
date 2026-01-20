import type { UserEnable, UserEnableId } from "../entities/user-enable.js";
import type { LoteId } from "../entities/lote.js";
import type { PresidentId } from "../entities/president.js";
import type { PartyId } from "../entities/party.js";
import type { AddressId } from "../entities/address.js";
import type { PhoneId } from "../entities/phone.js";

export type UserEnableRepositoryCreateInput = {
  loteId: LoteId;
  exercise: number;
  presidentId: PresidentId;
  partyId: PartyId;
  sSN: number;
  voterId: number;
  name: string;
  profile: string;
  activateKey: string;
  oldPassword: string;
  newPassword: string;
  email: string;
  alternativeEmail: string;
  dOB: Date;
  addressId: AddressId;
  phoneId: PhoneId;
  pDFPath: string;
};

export interface IUserEnableRepository {
  create(input: UserEnableRepositoryCreateInput): Promise<UserEnable>;
  update(id: UserEnableId, input: Partial<UserEnableRepositoryCreateInput>): Promise<UserEnable>;
  delete(id: UserEnableId): Promise<void>;
  getById(id: UserEnableId): Promise<UserEnable | null>;
  list(take?: number, skip?: number): Promise<UserEnable[]>;
  listByLoteId(loteId: LoteId, take?: number, skip?: number): Promise<UserEnable[]>;
}
