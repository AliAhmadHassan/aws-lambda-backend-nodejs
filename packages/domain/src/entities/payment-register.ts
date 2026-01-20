import { NatureOfResource } from "../enums/nature-of-resource.enum.js";
import { OriginOfResource } from "../enums/origin-of-resource.enum.js";
import { TypeOfPayment } from "../enums/type-of-payment.enum.js";
import { TypeOfTransfer } from "../enums/type-of-transfer.enum.js";
import { BankDataId } from "./bank-data.js";

export type PaymentRegisterId = string;

export class PaymentRegister{
    constructor(
        public readonly id: PaymentRegisterId,
        public paymentDate: Date,
        public originOfResource: OriginOfResource,
        public natureOfResource: NatureOfResource,
        public typeOfPayment: TypeOfPayment,
        public typeOfTransfer: TypeOfTransfer,
        public paymentDocumentNumber: string,
        public amountOfPaymentDocument: number,
        public discount: number,
        public fees: number,
        public penalty: number,
        public launchNumber: string,
        public bankDataId: BankDataId
    ){}
}