import { TypeOfProvider } from "../enums/type-of-provider.enum.js";

export type ProviderDataId = string;

export class ProviderData{
    constructor(
        public readonly id: ProviderDataId,
        public typeOfProvider: TypeOfProvider,
        public sSN: number,
        public personName: string
    ){}
}