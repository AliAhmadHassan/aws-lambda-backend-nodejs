import type { PaymentRegister } from "@ext/domain";

export class PaymentRegisterDto {
  constructor(
    public readonly id: PaymentRegister["id"],
    public readonly paymentDate: PaymentRegister["paymentDate"],
    public readonly originOfResource: PaymentRegister["originOfResource"],
    public readonly natureOfResource: PaymentRegister["natureOfResource"],
    public readonly typeOfPayment: PaymentRegister["typeOfPayment"],
    public readonly typeOfTransfer: PaymentRegister["typeOfTransfer"],
    public readonly paymentDocumentNumber: PaymentRegister["paymentDocumentNumber"],
    public readonly amountOfPaymentDocument: PaymentRegister["amountOfPaymentDocument"],
    public readonly discount: PaymentRegister["discount"],
    public readonly fees: PaymentRegister["fees"],
    public readonly penalty: PaymentRegister["penalty"],
    public readonly launchNumber: PaymentRegister["launchNumber"],
    public readonly bankDataId: PaymentRegister["bankDataId"]
  ) {}

  static from(register: PaymentRegister) {
    return new PaymentRegisterDto(
      register.id,
      register.paymentDate,
      register.originOfResource,
      register.natureOfResource,
      register.typeOfPayment,
      register.typeOfTransfer,
      register.paymentDocumentNumber,
      register.amountOfPaymentDocument,
      register.discount,
      register.fees,
      register.penalty,
      register.launchNumber,
      register.bankDataId
    );
  }
}
