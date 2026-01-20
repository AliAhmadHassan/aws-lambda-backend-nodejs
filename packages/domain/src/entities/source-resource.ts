import { NatureOfResource } from "../enums/nature-of-resource.enum.js";
import { OriginOfResource } from "../enums/origin-of-resource.enum.js";
import { ReleaseType } from "../enums/release-type.enum.js";
import { TypeOfSourceResource } from "../enums/type-of-source-resource.enum.js";
import { BankDataId } from "./bank-data.js";
import { LoteId } from "./lote.js";

export type SourceResourceId = string;

export class SourceResource{
    constructor(
        public readonly id: SourceResourceId,
        public loteId: LoteId,
        public releaseType: ReleaseType,
        public entryDate: Date,
        public value: number,
        public originOfResource: OriginOfResource,
        public natureOfResource: NatureOfResource,
        public typeOfSourceResource: TypeOfSourceResource,
        public ssnOrEin: number,
        public name: string,
        public revenueClassification:string ,
        public voterRegistrationCard: string,
        public donationReceiptNo: string,
        public typeOfResource: string,
        public type: string,
        public bankDataId: BankDataId,
        public exercise: number,
        public accountProvider: string
    ){}
}