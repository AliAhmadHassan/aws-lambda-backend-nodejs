import type { IQualificationFlowRepository } from "@ext/domain";
import { QualificationFlowDto } from "../../dtos/qualification-flow.dto.js";

export class ListQualificationFlowsByLoteUseCase {
  constructor(private readonly repo: IQualificationFlowRepository) {}

  async execute(loteId: string, take?: number, skip?: number) {
    const flows = await this.repo.listByLoteId(loteId, take, skip);
    return flows.map(QualificationFlowDto.from);
  }
}
