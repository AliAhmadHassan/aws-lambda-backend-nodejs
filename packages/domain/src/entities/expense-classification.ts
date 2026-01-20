export type ExpenseClassificationId = string;

export class ExpenseClassification{
    constructor(
        public readonly id: ExpenseClassificationId,
        public expenseDescription: string,
        public sPCAExpenseDescription: string,
        public expenseValue: number
    ){}
}