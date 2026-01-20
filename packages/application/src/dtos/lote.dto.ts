import type { Lote } from "@ext/domain";

export class LoteDto {
  constructor(
    public readonly id: Lote["id"],
    public readonly clientId: Lote["clientId"],
    public readonly loginId: Lote["loginId"],
    public readonly typeOfRPA: Lote["typeOfRPA"],
    public readonly createdAt: Lote["createdAt"],
    public readonly updatedAt: Lote["updatedAt"]
  ) {}

  static from(lote: Lote) {
    return new LoteDto(
      lote.id,
      lote.clientId,
      lote.loginId,
      lote.typeOfRPA,
      lote.createdAt,
      lote.updatedAt
    );
  }
}
