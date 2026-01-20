import { BankDataId } from "./bank-data.js";

export type CostId = string;

export class Cost{
    constructor(
        public readonly id: CostId,
        public bankId: BankDataId,
        public accountType: string,
    ){}
}