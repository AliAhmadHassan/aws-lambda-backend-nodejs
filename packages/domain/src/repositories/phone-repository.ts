import type { Phone, PhoneId } from "../entities/phone.js";
import { TypeOfPhone } from "../enums/type-of-phone.enum.js";

export type PhoneRepositoryCreateInput = {
  typeOfPhone: TypeOfPhone;
  dDI: number;
  dDD: number;
  phoneNumber: number;
};

export interface IPhoneRepository {
  create(input: PhoneRepositoryCreateInput): Promise<Phone>;
  update(id: PhoneId, input: Partial<PhoneRepositoryCreateInput>): Promise<Phone>;
  delete(id: PhoneId): Promise<void>;
  getById(id: PhoneId): Promise<Phone | null>;
  list(take?: number, skip?: number): Promise<Phone[]>;
}
