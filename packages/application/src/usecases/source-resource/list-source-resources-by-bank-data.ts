import type { ISourceResourceRepository } from "@ext/domain";
import { SourceResourceDto } from "../../dtos/source-resource.dto.js";

export class ListSourceResourcesByBankDataUseCase {
  constructor(private readonly repo: ISourceResourceRepository) {}

  async execute(bankDataId: string, take?: number, skip?: number) {
    const sourceResources = await this.repo.listByBankDataId(bankDataId, take, skip);
    return sourceResources.map(SourceResourceDto.from);
  }
}
