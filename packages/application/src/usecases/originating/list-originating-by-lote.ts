import type { IOriginatingRepository } from "@ext/domain";
import { OriginatingDto } from "../../dtos/originating.dto.js";

export class ListOriginatingByLoteUseCase {
  constructor(private readonly repo: IOriginatingRepository) {}

  async execute(loteId: string, take?: number, skip?: number) {
    const entries = await this.repo.listByLoteId(loteId, take, skip);
    return entries.map(OriginatingDto.from);
  }
}
