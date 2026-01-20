import type { ILoteRepository } from "@ext/domain";
import { LoteDto } from "../../dtos/lote.dto.js";

export class GetLoteUseCase {
  constructor(private readonly repo: ILoteRepository) {}

  async execute(id: string) {
    const lote = await this.repo.getById(id);
    if (!lote) return null;
    return LoteDto.from(lote);
  }
}
