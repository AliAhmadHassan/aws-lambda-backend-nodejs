import type { BankData } from "@ext/domain";

export class BankDataDto {
  constructor(
    public readonly id: BankData["id"],
    public readonly bankAccount: BankData["bankAccount"] | undefined,
    public readonly bankStatementDocumentNumber: BankData["bankStatementDocumentNumber"] | undefined,
    public readonly bank: BankData["bank"] | undefined,
    public readonly agency: BankData["agency"],
    public readonly agencyDigit: BankData["agencyDigit"],
    public readonly currentAccount: BankData["currentAccount"],
    public readonly currentAccountDigit: BankData["currentAccountDigit"]
  ) {}

  static from(bankData: BankData) {
    return new BankDataDto(
      bankData.id,
      bankData.bankAccount,
      bankData.bankStatementDocumentNumber,
      bankData.bank,
      bankData.agency,
      bankData.agencyDigit,
      bankData.currentAccount,
      bankData.currentAccountDigit
    );
  }
}
