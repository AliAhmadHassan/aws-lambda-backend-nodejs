export type BankDataId = string;

export class BankData {
  constructor(
    public readonly id: BankDataId,
    public bankAccount: string | undefined,
    public bankStatementDocumentNumber: string | undefined,
    public bank: string | undefined,
    public agency: number, //bankBranch
    public agencyDigit: number, //bankBranchDigit
    public currentAccount: number, //checkingAccount
    public currentAccountDigit: number //checkingAccountDigit
  ) {}
}
