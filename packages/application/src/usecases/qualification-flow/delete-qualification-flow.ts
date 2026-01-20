import type { IQualificationFlowRepository } from "@ext/domain";

export class DeleteQualificationFlowUseCase {
  constructor(private readonly repo: IQualificationFlowRepository) {}

  async execute(id: string) {
    await this.repo.delete(id);
  }
}
