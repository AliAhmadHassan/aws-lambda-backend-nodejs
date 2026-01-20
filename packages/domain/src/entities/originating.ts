import { LoteId } from "./lote.js";

export type OriginatingId = string;

export class Originating{
    constructor(
        public readonly id: OriginatingId,
        public loteId: LoteId,
        public transaction: string,
        public name: string,
        public sSN: number,
        public forward: number,
        public receipt: string,
        public value: number,
        public invoice: string
    ){}
}