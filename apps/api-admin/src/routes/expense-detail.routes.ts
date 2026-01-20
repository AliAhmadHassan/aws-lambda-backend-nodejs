import { Hono } from "hono";
import { z } from "zod";
import type { buildContainer } from "../di/container.js";

const expenseDetailBodySchema = z.object({
  shortDescription: z.string().min(1),
  beneficiarysName: z.string().min(1),
  positionPoliticalParty: z.string().min(1),
  vehicleLicensePlate: z.string().min(1),
  quantity: z.coerce.number().int().nonnegative(),
  itemValue: z.coerce.number().nonnegative(),
  finality: z.string().min(1),
  fillBeneficiary: z.coerce.boolean(),
  fillFinality: z.coerce.boolean(),
  fillQuantity: z.coerce.boolean(),
  expenseClassificationId: z.string().min(1)
});

const updateExpenseDetailBodySchema = expenseDetailBodySchema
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

type ExpenseDetailResponse = {
  id: string;
  shortDescription: string;
  beneficiarysName: string;
  positionPoliticalParty: string;
  vehicleLicensePlate: string;
  quantity: number;
  itemValue: number;
  finality: string;
  fillBeneficiary: boolean;
  fillFinality: boolean;
  fillQuantity: boolean;
  expenseClassificationId: string;
};

const toExpenseDetailResponse = (detail: ExpenseDetailResponse) => ({
  id: detail.id,
  shortDescription: detail.shortDescription,
  beneficiarysName: detail.beneficiarysName,
  positionPoliticalParty: detail.positionPoliticalParty,
  vehicleLicensePlate: detail.vehicleLicensePlate,
  quantity: detail.quantity,
  itemValue: detail.itemValue,
  finality: detail.finality,
  fillBeneficiary: detail.fillBeneficiary,
  fillFinality: detail.fillFinality,
  fillQuantity: detail.fillQuantity,
  expenseClassificationId: detail.expenseClassificationId
});

export function expenseDetailRoutes(container: ReturnType<typeof buildContainer>) {
  const r = new Hono();

  r.post("/", async (c) => {
    const body = expenseDetailBodySchema.parse(await c.req.json());
    const result = await container.expenseDetail.create.execute(body);
    return c.json(toExpenseDetailResponse(result as ExpenseDetailResponse), 201);
  });

  r.get("/", async (c) => {
    const query = listQuerySchema.parse(c.req.query() ?? {});
    const items = await container.expenseDetail.list.execute(query.take, query.skip);
    return c.json(items.map((item) => toExpenseDetailResponse(item as ExpenseDetailResponse)));
  });

  r.get("/classification/:expenseClassificationId", async (c) => {
    const query = listQuerySchema.parse(c.req.query() ?? {});
    const items = await container.expenseDetail.listByExpenseClassification.execute(
      c.req.param("expenseClassificationId"),
      query.take,
      query.skip
    );
    return c.json(items.map((item) => toExpenseDetailResponse(item as ExpenseDetailResponse)));
  });

  r.get("/:id", async (c) => {
    const result = await container.expenseDetail.get.execute(c.req.param("id"));
    if (!result) return c.json({ error: "Not found" }, 404);
    return c.json(toExpenseDetailResponse(result as ExpenseDetailResponse));
  });

  r.patch("/:id", async (c) => {
    const body = updateExpenseDetailBodySchema.parse(await c.req.json());
    const result = await container.expenseDetail.update.execute(c.req.param("id"), body);
    return c.json(toExpenseDetailResponse(result as ExpenseDetailResponse));
  });

  r.delete("/:id", async (c) => {
    await container.expenseDetail.delete.execute(c.req.param("id"));
    return c.body(null, 204);
  });

  return r;
}
