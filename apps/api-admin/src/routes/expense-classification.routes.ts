import { Hono } from "hono";
import { z } from "zod";
import type { buildContainer } from "../di/container.js";

const expenseClassificationBodySchema = z.object({
  expenseDescription: z.string().min(1),
  sPCAExpenseDescription: z.string().min(1),
  expenseValue: z.coerce.number().nonnegative()
});

const updateExpenseClassificationBodySchema = expenseClassificationBodySchema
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

type ExpenseClassificationResponse = {
  id: string;
  expenseDescription: string;
  sPCAExpenseDescription: string;
  expenseValue: number;
};

const toExpenseClassificationResponse = (classification: ExpenseClassificationResponse) => ({
  id: classification.id,
  expenseDescription: classification.expenseDescription,
  sPCAExpenseDescription: classification.sPCAExpenseDescription,
  expenseValue: classification.expenseValue
});

export function expenseClassificationRoutes(container: ReturnType<typeof buildContainer>) {
  const r = new Hono();

  r.post("/", async (c) => {
    const body = expenseClassificationBodySchema.parse(await c.req.json());
    const result = await container.expenseClassification.create.execute(body);
    return c.json(toExpenseClassificationResponse(result as ExpenseClassificationResponse), 201);
  });

  r.get("/", async (c) => {
    const query = listQuerySchema.parse(c.req.query() ?? {});
    const items = await container.expenseClassification.list.execute(query.take, query.skip);
    return c.json(items.map((item) => toExpenseClassificationResponse(item as ExpenseClassificationResponse)));
  });

  r.get("/:id", async (c) => {
    const result = await container.expenseClassification.get.execute(c.req.param("id"));
    if (!result) return c.json({ error: "Not found" }, 404);
    return c.json(toExpenseClassificationResponse(result as ExpenseClassificationResponse));
  });

  r.patch("/:id", async (c) => {
    const body = updateExpenseClassificationBodySchema.parse(await c.req.json());
    const result = await container.expenseClassification.update.execute(c.req.param("id"), body);
    return c.json(toExpenseClassificationResponse(result as ExpenseClassificationResponse));
  });

  r.delete("/:id", async (c) => {
    await container.expenseClassification.delete.execute(c.req.param("id"));
    return c.body(null, 204);
  });

  return r;
}
