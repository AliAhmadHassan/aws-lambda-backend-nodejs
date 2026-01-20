import type { ILoteRepository } from "@ext/domain";
import { LoteDto } from "../../dtos/lote.dto.js";

export class CreateLoteUseCase {
  constructor(private readonly repo: ILoteRepository) {}

  async execute(input: { clientId: string; loginId: string; typeOfRPA?: number }) {
    const lote = await this.repo.create(input);
    return LoteDto.from(lote);
  }
}
