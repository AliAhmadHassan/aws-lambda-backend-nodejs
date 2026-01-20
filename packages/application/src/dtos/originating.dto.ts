import type { Originating } from "@ext/domain";

export class OriginatingDto {
  constructor(
    public readonly id: Originating["id"],
    public readonly loteId: Originating["loteId"],
    public readonly transaction: Originating["transaction"],
    public readonly name: Originating["name"],
    public readonly sSN: Originating["sSN"],
    public readonly forward: Originating["forward"],
    public readonly receipt: Originating["receipt"],
    public readonly value: Originating["value"],
    public readonly invoice: Originating["invoice"]
  ) {}

  static from(originating: Originating) {
    return new OriginatingDto(
      originating.id,
      originating.loteId,
      originating.transaction,
      originating.name,
      originating.sSN,
      originating.forward,
      originating.receipt,
      originating.value,
      originating.invoice
    );
  }
}
