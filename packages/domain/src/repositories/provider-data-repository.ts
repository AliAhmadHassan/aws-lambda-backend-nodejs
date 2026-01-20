import type { ProviderData, ProviderDataId } from "../entities/provider-data.js";
import { TypeOfProvider } from "../enums/type-of-provider.enum.js";

export type ProviderDataRepositoryCreateInput = {
  typeOfProvider: TypeOfProvider;
  sSN: number;
  personName: string;
};

export interface IProviderDataRepository {
  create(input: ProviderDataRepositoryCreateInput): Promise<ProviderData>;
  update(id: ProviderDataId, input: Partial<ProviderDataRepositoryCreateInput>): Promise<ProviderData>;
  delete(id: ProviderDataId): Promise<void>;
  getById(id: ProviderDataId): Promise<ProviderData | null>;
  list(take?: number, skip?: number): Promise<ProviderData[]>;
}
