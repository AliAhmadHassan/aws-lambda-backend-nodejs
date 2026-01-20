import { TypeOfAddress } from "../enums/type-of-address.enum.js";

export type AddressId = string;

export class Address{
    constructor(
        public readonly id: AddressId,
        public typeOfAddress: TypeOfAddress,
        public street: string,
        public addressNumber: number,
        public complement: string | undefined,
        public state: string,
        public county: string,
        public zipcode: number,
    ){}
}