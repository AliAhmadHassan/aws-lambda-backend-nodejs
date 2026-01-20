import type { Address, AddressId } from "../entities/address.js";
import { TypeOfAddress } from "../enums/type-of-address.enum.js";

export type AddressRepositoryCreateInput = {
  typeOfAddress: TypeOfAddress;
  street: string;
  addressNumber: number;
  complement?: string;
  state: string;
  county: string;
  zipcode: number;
};

export interface IAddressRepository {
  create(input: AddressRepositoryCreateInput): Promise<Address>;
  update(id: AddressId, input: Partial<AddressRepositoryCreateInput>): Promise<Address>;
  delete(id: AddressId): Promise<void>;
  getById(id: AddressId): Promise<Address | null>;
  list(take?: number, skip?: number): Promise<Address[]>;
}
