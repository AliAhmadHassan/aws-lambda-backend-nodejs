import { TypeOfPhone } from "../enums/type-of-phone.enum.js";

export type PhoneId = string;

export class Phone{
    constructor(
        public readonly id: PhoneId,
        public typeOfPhone: TypeOfPhone,
        public dDI: number,
        public dDD: number,
        public phoneNumber: number,
    ){}
}