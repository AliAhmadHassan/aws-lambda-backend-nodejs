import type { IPhoneRepository } from "@ext/domain";
import { PhoneDto } from "../../dtos/phone.dto.js";

export class GetPhoneUseCase {
  constructor(private readonly repo: IPhoneRepository) {}

  async execute(id: string) {
    const phone = await this.repo.getById(id);
    return phone ? PhoneDto.from(phone) : null;
  }
}
