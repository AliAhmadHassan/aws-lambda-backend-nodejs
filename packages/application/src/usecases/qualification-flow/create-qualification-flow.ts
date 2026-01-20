import type { QualificationFlowRepositoryCreateInput, IQualificationFlowRepository } from "@ext/domain";

export class CreateQualificationFlowUseCase {
  constructor(private readonly repo: IQualificationFlowRepository) {}

  async execute(input: QualificationFlowRepositoryCreateInput) {
    const flow = await this.repo.create(input);
    return { id: flow.id };
  }
}
