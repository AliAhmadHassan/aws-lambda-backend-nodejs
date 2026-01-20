import type { IQualificationFlowRepository } from "@ext/domain";
import { QualificationFlowDto } from "../../dtos/qualification-flow.dto.js";

export class GetQualificationFlowUseCase {
  constructor(private readonly repo: IQualificationFlowRepository) {}

  async execute(id: string) {
    const flow = await this.repo.getById(id);
    if (!flow) return null;
    return QualificationFlowDto.from(flow);
  }
}
