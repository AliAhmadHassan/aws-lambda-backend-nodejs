import type {
  IPaymentRegisterRepository,
  PaymentRegisterId,
  PaymentRegisterRepositoryCreateInput
} from "@ext/domain";
import {
  NatureOfResource,
  OriginOfResource,
  PaymentRegister,
  TypeOfPayment,
  TypeOfTransfer
} from "@ext/domain";
import type { PaymentRegister as PaymentRegisterModel } from "@prisma/client";
import { prisma } from "../prisma/client.js";

export class PaymentRegisterRepositoryPg implements IPaymentRegisterRepository {
  async create(input: PaymentRegisterRepositoryCreateInput): Promise<PaymentRegister> {
    const row = await prisma.paymentRegister.create({ data: input });
    return this.toEntity(row);
  }

  async update(
    id: PaymentRegisterId,
    input: Partial<PaymentRegisterRepositoryCreateInput>
  ): Promise<PaymentRegister> {
    const row = await prisma.paymentRegister.update({ where: { id }, data: input });
    return this.toEntity(row);
  }

  async delete(id: PaymentRegisterId): Promise<void> {
    await prisma.paymentRegister.delete({ where: { id } });
  }

  async getById(id: PaymentRegisterId): Promise<PaymentRegister | null> {
    const row = await prisma.paymentRegister.findUnique({ where: { id } });
    return row ? this.toEntity(row) : null;
  }

  async list(take = 50, skip = 0): Promise<PaymentRegister[]> {
    const rows = await prisma.paymentRegister.findMany({
      take,
      skip,
      orderBy: { createdAt: "desc" }
    });
    return rows.map((row) => this.toEntity(row));
  }

  async listByBankDataId(bankDataId: string, take = 50, skip = 0): Promise<PaymentRegister[]> {
    const rows = await prisma.paymentRegister.findMany({
      where: { bankDataId },
      take,
      skip,
      orderBy: { createdAt: "desc" }
    });
    return rows.map((row) => this.toEntity(row));
  }

  private toEntity(row: PaymentRegisterModel): PaymentRegister {
    return new PaymentRegister(
      row.id,
      row.paymentDate,
      row.originOfResource as OriginOfResource,
      row.natureOfResource as NatureOfResource,
      row.typeOfPayment as TypeOfPayment,
      row.typeOfTransfer as TypeOfTransfer,
      row.paymentDocumentNumber,
      row.amountOfPaymentDocument,
      row.discount,
      row.fees,
      row.penalty,
      row.launchNumber,
      row.bankDataId
    );
  }
}
