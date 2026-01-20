import type { RegisterUser, RegisterUserId } from "../entities/register-user.js";
import type { LoteId } from "../entities/lote.js";
import type { PartyId } from "../entities/party.js";
import type { PresidentId } from "../entities/president.js";

export type RegisterUserRepositoryCreateInput = {
  loteId: LoteId;
  year: number;
  accountabilityPeriodFrom: string;
  accountabilityPeriodTo: string;
  email: string;
  password: string;
  partyId: PartyId;
  presidentId: PresidentId;
};

export interface IRegisterUserRepository {
  create(input: RegisterUserRepositoryCreateInput): Promise<RegisterUser>;
  update(id: RegisterUserId, input: Partial<RegisterUserRepositoryCreateInput>): Promise<RegisterUser>;
  delete(id: RegisterUserId): Promise<void>;
  getById(id: RegisterUserId): Promise<RegisterUser | null>;
  list(take?: number, skip?: number): Promise<RegisterUser[]>;
  listByLoteId(loteId: LoteId, take?: number, skip?: number): Promise<RegisterUser[]>;
}
