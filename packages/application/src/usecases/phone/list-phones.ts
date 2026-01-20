import type { IPhoneRepository } from "@ext/domain";
import { PhoneDto } from "../../dtos/phone.dto.js";

export class ListPhonesUseCase {
  constructor(private readonly repo: IPhoneRepository) {}

  async execute(take?: number, skip?: number) {
    const phones = await this.repo.list(take, skip);
    return phones.map(PhoneDto.from);
  }
}
