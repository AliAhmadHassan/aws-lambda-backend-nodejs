import type { QualificationFlow, QualificationFlowId } from "../entities/qualification-flow.js";
import type { PartyId } from "../entities/party.js";
import type { PresidentId } from "../entities/president.js";
import type { LoteId } from "../entities/lote.js";

export type QualificationFlowRepositoryCreateInput = {
  loteId: LoteId;
  partyId: PartyId;
  exercise: number;
  periodOfAccountabilityFrom?: Date;
  periodOfAccountabilityTo?: Date;
  qualificationType: string;
  presidentId: PresidentId;
  activateKey?: string;
};

export interface IQualificationFlowRepository {
  create(input: QualificationFlowRepositoryCreateInput): Promise<QualificationFlow>;
  update(id: QualificationFlowId, input: Partial<QualificationFlowRepositoryCreateInput>): Promise<QualificationFlow>;
  delete(id: QualificationFlowId): Promise<void>;
  getById(id: QualificationFlowId): Promise<QualificationFlow | null>;
  list(take?: number, skip?: number): Promise<QualificationFlow[]>;
  listByLoteId(loteId: LoteId, take?: number, skip?: number): Promise<QualificationFlow[]>;
}
