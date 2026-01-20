import { Hono } from "hono";
import { z } from "zod";
import type { buildContainer } from "../di/container.js";

const bodySchema = z.object({
  expenseDataId: z.string().min(1),
  donationDataId: z.string().min(1),
  paymentRegisterId: z.string().min(1)
});

const listQuerySchema = z.object({
  take: z
    .preprocess((value) => (value ? Number(value) : undefined), z.number().int().positive().optional()),
  skip: z
    .preprocess((value) => (value ? Number(value) : undefined), z.number().int().nonnegative().optional())
});

export function expenseDonationPaymentRegisterRoutes(container: ReturnType<typeof buildContainer>) {
  const r = new Hono();

  r.post("/", async (c) => {
    const payload = bodySchema.parse(await c.req.json());
    const result = await container.expenseDonationPaymentRegister.create.execute(payload);
    return c.json(result, 201);
  });

  r.get("/", async (c) => {
    const query = listQuerySchema.parse(c.req.query() ?? {});
    const entries = await container.expenseDonationPaymentRegister.list.execute(query.take, query.skip);
    return c.json(entries);
  });

  r.get("/expense-data/:expenseDataId", async (c) => {
    const result = await container.expenseDonationPaymentRegister.getByExpenseData.execute(
      c.req.param("expenseDataId")
    );
    if (!result) return c.json({ error: "Not found" }, 404);
    return c.json(result);
  });

  r.get("/payment-register/:paymentRegisterId", async (c) => {
    const result = await container.expenseDonationPaymentRegister.getByPaymentRegister.execute(
      c.req.param("paymentRegisterId")
    );
    if (!result) return c.json({ error: "Not found" }, 404);
    return c.json(result);
  });

  r.delete("/expense-data/:expenseDataId", async (c) => {
    await container.expenseDonationPaymentRegister.deleteByExpenseData.execute(c.req.param("expenseDataId"));
    return c.body(null, 204);
  });

  r.delete("/payment-register/:paymentRegisterId", async (c) => {
    await container.expenseDonationPaymentRegister.deleteByPaymentRegister.execute(
      c.req.param("paymentRegisterId")
    );
    return c.body(null, 204);
  });

  return r;
}
