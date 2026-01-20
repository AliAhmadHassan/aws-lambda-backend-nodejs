import type { SourceResource, SourceResourceId } from "../entities/source-resource.js";
import type { LoteId } from "../entities/lote.js";
import { ReleaseType } from "../enums/release-type.enum.js";
import { OriginOfResource } from "../enums/origin-of-resource.enum.js";
import { NatureOfResource } from "../enums/nature-of-resource.enum.js";
import { TypeOfSourceResource } from "../enums/type-of-source-resource.enum.js";
import type { BankDataId } from "../entities/bank-data.js";

export type SourceResourceRepositoryCreateInput = {
  loteId: LoteId;
  releaseType: ReleaseType;
  entryDate: Date;
  value: number;
  originOfResource: OriginOfResource;
  natureOfResource: NatureOfResource;
  typeOfSourceResource: TypeOfSourceResource;
  ssnOrEin: number;
  name: string;
  revenueClassification: string;
  voterRegistrationCard: string;
  donationReceiptNo: string;
  typeOfResource: string;
  type: string;
  bankDataId: BankDataId;
  exercise: number;
  accountProvider: string;
};

export interface ISourceResourceRepository {
  create(input: SourceResourceRepositoryCreateInput): Promise<SourceResource>;
  update(id: SourceResourceId, input: Partial<SourceResourceRepositoryCreateInput>): Promise<SourceResource>;
  delete(id: SourceResourceId): Promise<void>;
  getById(id: SourceResourceId): Promise<SourceResource | null>;
  list(take?: number, skip?: number): Promise<SourceResource[]>;
  listByLoteId(loteId: LoteId, take?: number, skip?: number): Promise<SourceResource[]>;
  listByBankDataId(bankDataId: BankDataId, take?: number, skip?: number): Promise<SourceResource[]>;
}
