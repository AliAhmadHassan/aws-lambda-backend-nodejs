import { LoteId } from "./lote.js";
import { PartyId } from "./party.js";
import { PresidentId } from "./president.js";

export type QualificationFlowId = string;

export class QualificationFlow{
    constructor(
        public readonly id: QualificationFlowId,
        public loteId: LoteId,
        public partyId: PartyId,
        public exercise: number,
        public periodOfAccountabilityFrom: Date | undefined,
        public periodOfAccountabilityTo: Date | undefined,
        public qualificationType: string,
        public presidentId: PresidentId,
        public activateKey: string | undefined
    ){}
}