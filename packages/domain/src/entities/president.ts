import { AddressId } from "./address.js";
import { PhoneId } from "./phone.js";

export type PresidentId = string;

export class President{
    constructor(
        public readonly id: PresidentId,
        public dOB: Date | undefined,
        public addressId: AddressId | undefined,
        public phoneId: PhoneId | undefined
    ){}
}