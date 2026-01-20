import type { ExpenseDetail } from "@ext/domain";

export class ExpenseDetailDto {
  constructor(
    public readonly id: ExpenseDetail["id"],
    public readonly shortDescription: ExpenseDetail["shortDescription"],
    public readonly beneficiarysName: ExpenseDetail["beneficiarysName"],
    public readonly positionPoliticalParty: ExpenseDetail["positionPoliticalParty"],
    public readonly vehicleLicensePlate: ExpenseDetail["vehicleLicensePlate"],
    public readonly quantity: ExpenseDetail["quantity"],
    public readonly itemValue: ExpenseDetail["itemValue"],
    public readonly finality: ExpenseDetail["finality"],
    public readonly fillBeneficiary: ExpenseDetail["fillBeneficiary"],
    public readonly fillFinality: ExpenseDetail["fillFinality"],
    public readonly fillQuantity: ExpenseDetail["fillQuantity"],
    public readonly expenseClassificationId: ExpenseDetail["expenseClassificationId"]
  ) {}

  static from(expenseDetail: ExpenseDetail) {
    return new ExpenseDetailDto(
      expenseDetail.id,
      expenseDetail.shortDescription,
      expenseDetail.beneficiarysName,
      expenseDetail.positionPoliticalParty,
      expenseDetail.vehicleLicensePlate,
      expenseDetail.quantity,
      expenseDetail.itemValue,
      expenseDetail.finality,
      expenseDetail.fillBeneficiary,
      expenseDetail.fillFinality,
      expenseDetail.fillQuantity,
      expenseDetail.expenseClassificationId
    );
  }
}
