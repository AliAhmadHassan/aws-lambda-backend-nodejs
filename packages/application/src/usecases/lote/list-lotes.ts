import type { ILoteRepository } from "@ext/domain";
import { LoteDto } from "../../dtos/lote.dto.js";

export class ListLotesUseCase {
  constructor(private readonly repo: ILoteRepository) {}

  async execute(take?: number, skip?: number) {
    const lotes = await this.repo.list(take, skip);
    return lotes.map(LoteDto.from);
  }
}
