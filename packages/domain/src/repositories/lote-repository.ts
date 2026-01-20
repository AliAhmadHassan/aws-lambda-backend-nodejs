import type { Lote } from "../entities/lote.js";
import { TypeOfRPA } from "../enums/type-of-rpa.enum.js";

export interface ILoteRepository {
  create(input: { clientId: string; loginId: string; typeOfRPA?: TypeOfRPA }): Promise<Lote>;
  update(id: string, input: { clientId?: string; loginId?: string; typeOfRPA?: TypeOfRPA }): Promise<Lote>;
  delete(id: string): Promise<void>;
  getById(id: string): Promise<Lote | null>;
  listByClientId(clientId: string, take?: number, skip?: number): Promise<Lote[]>;
  list(take?: number, skip?: number): Promise<Lote[]>;
}
