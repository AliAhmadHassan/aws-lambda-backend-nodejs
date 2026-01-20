import type { Login } from "../entities/login.js";

export interface ILoginRepository {
  create(input: { userName: string; password: string }): Promise<Login>;
  update(id: string, input: { userName?: string; password?: string }): Promise<Login>;
  delete(id: string): Promise<void>;
  getById(id: string): Promise<Login | null>;
  list(take?: number, skip?: number): Promise<Login[]>;
}
