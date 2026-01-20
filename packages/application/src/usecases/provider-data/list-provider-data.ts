import type { IProviderDataRepository } from "@ext/domain";
import { ProviderDataDto } from "../../dtos/provider-data.dto.js";

export class ListProviderDataUseCase {
  constructor(private readonly repo: IProviderDataRepository) {}

  async execute(take?: number, skip?: number) {
    const providers = await this.repo.list(take, skip);
    return providers.map(ProviderDataDto.from);
  }
}
