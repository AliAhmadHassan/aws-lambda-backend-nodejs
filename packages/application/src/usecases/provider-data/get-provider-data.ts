import type { IProviderDataRepository } from "@ext/domain";
import { ProviderDataDto } from "../../dtos/provider-data.dto.js";

export class GetProviderDataUseCase {
  constructor(private readonly repo: IProviderDataRepository) {}

  async execute(id: string) {
    const providerData = await this.repo.getById(id);
    return providerData ? ProviderDataDto.from(providerData) : null;
  }
}
