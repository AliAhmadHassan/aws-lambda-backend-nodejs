import type { IQualificationFlowRepository } from "@ext/domain";
import { QualificationFlowDto } from "../../dtos/qualification-flow.dto.js";

export class ListQualificationFlowsUseCase {
  constructor(private readonly repo: IQualificationFlowRepository) {}

  async execute(take?: number, skip?: number) {
    const flows = await this.repo.list(take, skip);
    return flows.map(QualificationFlowDto.from);
  }
}
