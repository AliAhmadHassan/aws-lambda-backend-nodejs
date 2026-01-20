import { LoteId } from "./lote.js";

export type RegisterUserId = string;

export class RegisterUser{
    constructor(
        public readonly id: RegisterUserId,
        public loteId: LoteId,
        public year: number,
        public accountabilityPeriodFrom: string,
        public accountabilityPeriodTo: string,
        public email: string,
        public password: string,
        public partyId: string,
        public presidentId: string
    ){}
}