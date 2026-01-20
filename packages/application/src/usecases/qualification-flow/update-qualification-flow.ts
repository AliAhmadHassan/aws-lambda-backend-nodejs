import type { IQualificationFlowRepository, QualificationFlowRepositoryCreateInput } from "@ext/domain";

export class UpdateQualificationFlowUseCase {
  constructor(private readonly repo: IQualificationFlowRepository) {}

  async execute(id: string, input: Partial<QualificationFlowRepositoryCreateInput>) {
    return this.repo.update(id, input);
  }
}
