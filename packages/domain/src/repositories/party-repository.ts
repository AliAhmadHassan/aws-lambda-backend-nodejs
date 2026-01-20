import type { Party, PartyId } from "../entities/party.js";

export type PartyRepositoryCreateInput = {
  ssn: number;
  name: string;
  number: number;
  sphere: string;
  state: string;
  district: string;
};

export interface IPartyRepository {
  create(input: PartyRepositoryCreateInput): Promise<Party>;
  update(id: PartyId, input: Partial<PartyRepositoryCreateInput>): Promise<Party>;
  delete(id: PartyId): Promise<void>;
  getById(id: PartyId): Promise<Party | null>;
  list(take?: number, skip?: number): Promise<Party[]>;
}
