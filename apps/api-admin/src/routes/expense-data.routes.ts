import { Hono } from "hono";
import { z } from "zod";
import type { buildContainer } from "../di/container.js";

const expenseDataBodySchema = z.object({
  loteId: z.string().min(1),
  externalId: z.coerce.number().int().nonnegative(),
  presidentId: z.string().min(1),
  accountant: z.string().min(1),
  accountantYear: z.coerce.number().int().positive(),
  receipt: z.string().min(1),
  documentDataId: z.string().min(1),
  expenseCostId: z.string().min(1),
  providerDataId: z.string().min(1),
  expenseClassificationId: z.string().min(1)
});

const updateExpenseDataBodySchema = expenseDataBodySchema
  .partial()
  .refine((payload) => Object.keys(payload).length > 0, {
    message: "At least one field must be provided"
  });

const listQuerySchema = z.object({
  take: z
    .preprocess((value) => (value ? Number(value) : undefined), z.number().int().positive().optional()),
  skip: z
    .preprocess((value) => (value ? Number(value) : undefined), z.number().int().nonnegative().optional())
});

type ExpenseDataResponse = {
  id: string;
  loteId: string;
  externalId: number;
  presidentId: string;
  accountant: string;
  accountantYear: number;
  receipt: string;
  documentDataId: string;
  expenseCostId: string;
  providerDataId: string;
  expenseClassificationId: string;
};

const toExpenseDataResponse = (expenseData: ExpenseDataResponse) => ({
  id: expenseData.id,
  loteId: expenseData.loteId,
  externalId: expenseData.externalId,
  presidentId: expenseData.presidentId,
  accountant: expenseData.accountant,
  accountantYear: expenseData.accountantYear,
  receipt: expenseData.receipt,
  documentDataId: expenseData.documentDataId,
  expenseCostId: expenseData.expenseCostId,
  providerDataId: expenseData.providerDataId,
  expenseClassificationId: expenseData.expenseClassificationId
});

export function expenseDataRoutes(container: ReturnType<typeof buildContainer>) {
  const r = new Hono();

  r.post("/", async (c) => {
    const body = expenseDataBodySchema.parse(await c.req.json());
    const result = await container.expenseData.create.execute(body);
    return c.json(toExpenseDataResponse(result as ExpenseDataResponse), 201);
  });

  r.get("/", async (c) => {
    const query = listQuerySchema.parse(c.req.query() ?? {});
    const items = await container.expenseData.list.execute(query.take, query.skip);
    return c.json(items.map((item) => toExpenseDataResponse(item as ExpenseDataResponse)));
  });

  r.get("/lote/:loteId", async (c) => {
    const query = listQuerySchema.parse(c.req.query() ?? {});
    const items = await container.expenseData.listByLote.execute(
      c.req.param("loteId"),
      query.take,
      query.skip
    );
    return c.json(items.map((item) => toExpenseDataResponse(item as ExpenseDataResponse)));
  });

  r.get("/:id", async (c) => {
    const result = await container.expenseData.get.execute(c.req.param("id"));
    if (!result) return c.json({ error: "Not found" }, 404);
    return c.json(toExpenseDataResponse(result as ExpenseDataResponse));
  });

  r.patch("/:id", async (c) => {
    const body = updateExpenseDataBodySchema.parse(await c.req.json());
    const result = await container.expenseData.update.execute(c.req.param("id"), body);
    return c.json(toExpenseDataResponse(result as ExpenseDataResponse));
  });

  r.delete("/:id", async (c) => {
    await container.expenseData.delete.execute(c.req.param("id"));
    return c.body(null, 204);
  });

  return r;
}
