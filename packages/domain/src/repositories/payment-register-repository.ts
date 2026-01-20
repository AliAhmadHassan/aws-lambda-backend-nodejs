import type { PaymentRegister, PaymentRegisterId } from "../entities/payment-register.js";
import { OriginOfResource } from "../enums/origin-of-resource.enum.js";
import { NatureOfResource } from "../enums/nature-of-resource.enum.js";
import { TypeOfPayment } from "../enums/type-of-payment.enum.js";
import { TypeOfTransfer } from "../enums/type-of-transfer.enum.js";
import type { BankDataId } from "../entities/bank-data.js";

export type PaymentRegisterRepositoryCreateInput = {
  paymentDate: Date;
  originOfResource: OriginOfResource;
  natureOfResource: NatureOfResource;
  typeOfPayment: TypeOfPayment;
  typeOfTransfer: TypeOfTransfer;
  paymentDocumentNumber: string;
  amountOfPaymentDocument: number;
  discount: number;
  fees: number;
  penalty: number;
  launchNumber: string;
  bankDataId: BankDataId;
};

export interface IPaymentRegisterRepository {
  create(input: PaymentRegisterRepositoryCreateInput): Promise<PaymentRegister>;
  update(id: PaymentRegisterId, input: Partial<PaymentRegisterRepositoryCreateInput>): Promise<PaymentRegister>;
  delete(id: PaymentRegisterId): Promise<void>;
  getById(id: PaymentRegisterId): Promise<PaymentRegister | null>;
  list(take?: number, skip?: number): Promise<PaymentRegister[]>;
  listByBankDataId(bankDataId: BankDataId, take?: number, skip?: number): Promise<PaymentRegister[]>;
}
