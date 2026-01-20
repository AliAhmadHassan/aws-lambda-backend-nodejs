import type { IPresidentRepository } from "@ext/domain";
import { PresidentDto } from "../../dtos/president.dto.js";

export class GetPresidentUseCase {
  constructor(private readonly repo: IPresidentRepository) {}

  async execute(id: string) {
    const president = await this.repo.getById(id);
    return president ? PresidentDto.from(president) : null;
  }
}
