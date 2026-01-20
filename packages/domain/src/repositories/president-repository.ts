import type { President, PresidentId } from "../entities/president.js";
import type { AddressId } from "../entities/address.js";
import type { PhoneId } from "../entities/phone.js";

export type PresidentRepositoryCreateInput = {
  dOB?: Date;
  addressId?: AddressId;
  phoneId?: PhoneId;
};

export interface IPresidentRepository {
  create(input: PresidentRepositoryCreateInput): Promise<President>;
  update(id: PresidentId, input: Partial<PresidentRepositoryCreateInput>): Promise<President>;
  delete(id: PresidentId): Promise<void>;
  getById(id: PresidentId): Promise<President | null>;
  list(take?: number, skip?: number): Promise<President[]>;
}
