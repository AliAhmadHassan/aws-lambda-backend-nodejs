import type { ISourceResourceRepository } from "@ext/domain";
import { SourceResourceDto } from "../../dtos/source-resource.dto.js";

export class ListSourceResourcesByLoteUseCase {
  constructor(private readonly repo: ISourceResourceRepository) {}

  async execute(loteId: string, take?: number, skip?: number) {
    const sourceResources = await this.repo.listByLoteId(loteId, take, skip);
    return sourceResources.map(SourceResourceDto.from);
  }
}
