import type { ILoteRepository } from "@ext/domain";
import { LoteDto } from "../../dtos/lote.dto.js";

export class UpdateLoteUseCase {
  constructor(private readonly repo: ILoteRepository) {}

  async execute(id: string, input: { clientId?: string; loginId?: string; typeOfRPA?: number }) {
    const lote = await this.repo.update(id, input);
    return LoteDto.from(lote);
  }
}
