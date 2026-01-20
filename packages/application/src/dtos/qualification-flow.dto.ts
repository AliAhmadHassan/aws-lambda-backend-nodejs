import type { QualificationFlow } from "@ext/domain";

export class QualificationFlowDto {
  constructor(
    public readonly id: QualificationFlow["id"],
    public readonly loteId: QualificationFlow["loteId"],
    public readonly partyId: QualificationFlow["partyId"],
    public readonly exercise: QualificationFlow["exercise"],
    public readonly periodOfAccountabilityFrom: QualificationFlow["periodOfAccountabilityFrom"] | undefined,
    public readonly periodOfAccountabilityTo: QualificationFlow["periodOfAccountabilityTo"] | undefined,
    public readonly qualificationType: QualificationFlow["qualificationType"],
    public readonly presidentId: QualificationFlow["presidentId"],
    public readonly activateKey: QualificationFlow["activateKey"] | undefined
  ) {}

  static from(flow: QualificationFlow) {
    return new QualificationFlowDto(
      flow.id,
      flow.loteId,
      flow.partyId,
      flow.exercise,
      flow.periodOfAccountabilityFrom,
      flow.periodOfAccountabilityTo,
      flow.qualificationType,
      flow.presidentId,
      flow.activateKey
    );
  }
}
