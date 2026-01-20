import type { ISourceResourceRepository } from "@ext/domain";
import { SourceResourceDto } from "../../dtos/source-resource.dto.js";

export class ListSourceResourcesUseCase {
  constructor(private readonly repo: ISourceResourceRepository) {}

  async execute(take?: number, skip?: number) {
    const sourceResources = await this.repo.list(take, skip);
    return sourceResources.map(SourceResourceDto.from);
  }
}
