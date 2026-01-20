import type { IOriginatingRepository } from "@ext/domain";
import { OriginatingDto } from "../../dtos/originating.dto.js";

export class GetOriginatingUseCase {
  constructor(private readonly repo: IOriginatingRepository) {}

  async execute(id: string) {
    const originating = await this.repo.getById(id);
    if (!originating) return null;
    return OriginatingDto.from(originating);
  }
}
