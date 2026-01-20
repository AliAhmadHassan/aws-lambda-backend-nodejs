import type { ISourceResourceRepository } from "@ext/domain";
import { SourceResourceDto } from "../../dtos/source-resource.dto.js";

export class GetSourceResourceUseCase {
  constructor(private readonly repo: ISourceResourceRepository) {}

  async execute(id: string) {
    const sourceResource = await this.repo.getById(id);
    if (!sourceResource) return null;
    return SourceResourceDto.from(sourceResource);
  }
}
