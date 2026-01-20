export type PartyId = string;

export class Party{
    constructor(
        public readonly id: PartyId,
        public ssn: number,
        public name: string,
        public number: number,
        public sphere: string,
        public state: string,
        public district: string
    ){}
}