import type { ILoteRepository } from "@ext/domain";
import { LoteDto } from "../../dtos/lote.dto.js";

export class ListLotesByClientUseCase {
  constructor(private readonly repo: ILoteRepository) {}

  async execute(clientId: string, take?: number, skip?: number) {
    const lotes = await this.repo.listByClientId(clientId, take, skip);
    return lotes.map(LoteDto.from);
  }
}
