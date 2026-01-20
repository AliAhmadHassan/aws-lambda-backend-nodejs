import { AddressId } from "./address.js";
import { LoteId } from "./lote.js";
import { PartyId } from "./party.js";
import { PhoneId } from "./phone.js";
import { PresidentId } from "./president.js";

export type UserEnableId = string;

export class UserEnable{
    constructor(
        public readonly id: UserEnableId,
        public loteId: LoteId,
        public exercise: number,
        public presidentId: PresidentId,
        public partyId: PartyId,
        public sSN: number,
        public voterId: number,
        public name: string,
        public profile: string,
        public activateKey: string,
        public oldPassword: string,
        public newPassword: string,
        public email: string,
        public alternativeEmail: string,
        public dOB: Date,
        public addressId: AddressId,
        public phoneId: PhoneId,
        public pDFPath: string
    ){}
}