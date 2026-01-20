import type { IOriginatingRepository } from "@ext/domain";
import { OriginatingDto } from "../../dtos/originating.dto.js";

export class ListOriginatingUseCase {
  constructor(private readonly repo: IOriginatingRepository) {}

  async execute(take?: number, skip?: number) {
    const entries = await this.repo.list(take, skip);
    return entries.map(OriginatingDto.from);
  }
}
