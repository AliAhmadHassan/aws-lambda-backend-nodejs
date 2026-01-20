import type {
  ExpenseDonationPaymentRegisterRepositoryCreateInput,
  IExpenseDonationPaymentRegisterRepository
} from "@ext/domain";
import { ExpenseDonationPaymentRegister } from "@ext/domain";
import type { ExpenseDonationPaymentRegister as ExpenseDonationPaymentRegisterModel } from "@prisma/client";
import { prisma } from "../prisma/client.js";

export class ExpenseDonationPaymentRegisterRepositoryPg implements IExpenseDonationPaymentRegisterRepository {
  async create(input: ExpenseDonationPaymentRegisterRepositoryCreateInput): Promise<ExpenseDonationPaymentRegister> {
    const row = await prisma.expenseDonationPaymentRegister.create({ data: input });
    return this.toEntity(row);
  }

  async deleteByExpenseDataId(expenseDataId: string): Promise<void> {
    await prisma.expenseDonationPaymentRegister.deleteMany({ where: { expenseDataId } });
  }

  async deleteByPaymentRegisterId(paymentRegisterId: string): Promise<void> {
    await prisma.expenseDonationPaymentRegister.deleteMany({ where: { paymentRegisterId } });
  }

  async getByExpenseDataId(expenseDataId: string): Promise<ExpenseDonationPaymentRegister | null> {
    const row = await prisma.expenseDonationPaymentRegister.findFirst({ where: { expenseDataId } });
    return row ? this.toEntity(row) : null;
  }

  async getByPaymentRegisterId(paymentRegisterId: string): Promise<ExpenseDonationPaymentRegister | null> {
    const row = await prisma.expenseDonationPaymentRegister.findFirst({ where: { paymentRegisterId } });
    return row ? this.toEntity(row) : null;
  }

  async list(take = 50, skip = 0): Promise<ExpenseDonationPaymentRegister[]> {
    const rows = await prisma.expenseDonationPaymentRegister.findMany({
      take,
      skip,
      orderBy: { createdAt: "desc" }
    });
    return rows.map((row) => this.toEntity(row));
  }

  private toEntity(row: ExpenseDonationPaymentRegisterModel): ExpenseDonationPaymentRegister {
    return new ExpenseDonationPaymentRegister(row.expenseDataId, row.donationDataId, row.paymentRegisterId);
  }
}
