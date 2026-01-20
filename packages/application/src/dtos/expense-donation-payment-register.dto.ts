import type { ExpenseDonationPaymentRegister } from "@ext/domain";

export class ExpenseDonationPaymentRegisterDto {
  constructor(
    public readonly expenseDataId: ExpenseDonationPaymentRegister["expenseDataId"],
    public readonly donationDataId: ExpenseDonationPaymentRegister["donationDataId"],
    public readonly paymentRegisterId: ExpenseDonationPaymentRegister["paymentRegisterId"]
  ) {}

  static from(register: ExpenseDonationPaymentRegister) {
    return new ExpenseDonationPaymentRegisterDto(
      register.expenseDataId,
      register.donationDataId,
      register.paymentRegisterId
    );
  }
}
