import type { IPresidentRepository } from "@ext/domain";
import { PresidentDto } from "../../dtos/president.dto.js";

export class ListPresidentsUseCase {
  constructor(private readonly repo: IPresidentRepository) {}

  async execute(take?: number, skip?: number) {
    const presidents = await this.repo.list(take, skip);
    return presidents.map(PresidentDto.from);
  }
}
