import { DonationDataId } from "./donation-data.js";
import { ExpenseDataId } from "./expense-data.js";
import { PaymentRegisterId } from "./payment-register.js";

export class ExpenseDonationPaymentRegister{
    constructor(
        public readonly expenseDataId: ExpenseDataId,
        public readonly donationDataId: DonationDataId,
        public readonly paymentRegisterId: PaymentRegisterId,
    ){}
}