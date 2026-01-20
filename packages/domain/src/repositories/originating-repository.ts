import type { Originating, OriginatingId } from "../entities/originating.js";
import type { LoteId } from "../entities/lote.js";

export type OriginatingRepositoryCreateInput = {
  loteId: LoteId;
  transaction: string;
  name: string;
  sSN: number;
  forward: number;
  receipt: string;
  value: number;
  invoice: string;
};

export interface IOriginatingRepository {
  create(input: OriginatingRepositoryCreateInput): Promise<Originating>;
  update(id: OriginatingId, input: Partial<OriginatingRepositoryCreateInput>): Promise<Originating>;
  delete(id: OriginatingId): Promise<void>;
  getById(id: OriginatingId): Promise<Originating | null>;
  list(take?: number, skip?: number): Promise<Originating[]>;
  listByLoteId(loteId: LoteId, take?: number, skip?: number): Promise<Originating[]>;
}
