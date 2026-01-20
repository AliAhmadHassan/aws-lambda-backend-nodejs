import type { ExpenseDonationPaymentRegister } from "../entities/expense-donation-payment-register.js";
import type { ExpenseDataId } from "../entities/expense-data.js";
import type { DonationDataId } from "../entities/donation-data.js";
import type { PaymentRegisterId } from "../entities/payment-register.js";

export type ExpenseDonationPaymentRegisterRepositoryCreateInput = {
  expenseDataId: ExpenseDataId;
  donationDataId: DonationDataId;
  paymentRegisterId: PaymentRegisterId;
};

export interface IExpenseDonationPaymentRegisterRepository {
  create(input: ExpenseDonationPaymentRegisterRepositoryCreateInput): Promise<ExpenseDonationPaymentRegister>;
  deleteByExpenseDataId(expenseDataId: ExpenseDataId): Promise<void>;
  deleteByPaymentRegisterId(paymentRegisterId: PaymentRegisterId): Promise<void>;
  getByExpenseDataId(expenseDataId: ExpenseDataId): Promise<ExpenseDonationPaymentRegister | null>;
  getByPaymentRegisterId(paymentRegisterId: PaymentRegisterId): Promise<ExpenseDonationPaymentRegister | null>;
  list(take?: number, skip?: number): Promise<ExpenseDonationPaymentRegister[]>;
}
