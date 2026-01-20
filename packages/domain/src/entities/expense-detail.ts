import { ExpenseClassificationId } from "./expense-classification.js";

export type ExpenseDetailId = string;

export class ExpenseDetail{
    constructor(
        public readonly id: ExpenseDetailId,
        public shortDescription: string,
        public beneficiarysName: string,
        public positionPoliticalParty: string,
        public vehicleLicensePlate: string,
        public quantity: number,
        public itemValue: number,
        public finality: string,
        public fillBeneficiary: boolean,
        public fillFinality: boolean,
        public fillQuantity: boolean,
        public expenseClassificationId: ExpenseClassificationId
    ){}
}