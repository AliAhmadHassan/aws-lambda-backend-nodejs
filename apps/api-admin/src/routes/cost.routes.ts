import { Hono } from "hono";
import { z } from "zod";
import type { buildContainer } from "../di/container.js";

const createCostBodySchema = z.object({
  bankId: z.string().min(1),
  accountType: z.string().min(1)
});

const updateCostBodySchema = createCostBodySchema.partial().refine((payload) => Object.keys(payload).length > 0, {
  message: "At least one field must be provided"
});

const listQuerySchema = z.object({
  take: z
    .preprocess((value) => (value ? Number(value) : undefined), z.number().int().positive().optional()),
  skip: z
    .preprocess((value) => (value ? Number(value) : undefined), z.number().int().nonnegative().optional())
});

type CostResponse = {
  id: string;
  bankId: string;
  accountType: string;
};

const toCostResponse = (cost: CostResponse) => ({
  id: cost.id,
  bankId: cost.bankId,
  accountType: cost.accountType
});

export function costRoutes(container: ReturnType<typeof buildContainer>) {
  const r = new Hono();

  r.post("/", async (c) => {
    const body = createCostBodySchema.parse(await c.req.json());
    const result = await container.cost.create.execute(body);
    return c.json(toCostResponse(result as CostResponse), 201);
  });

  r.get("/", async (c) => {
    const query = listQuerySchema.parse(c.req.query() ?? {});
    const costs = await container.cost.list.execute(query.take, query.skip);
    return c.json(costs.map((cost) => toCostResponse(cost as CostResponse)));
  });

  r.get("/bank/:bankId", async (c) => {
    const query = listQuerySchema.parse(c.req.query() ?? {});
    const costs = await container.cost.listByBank.execute(
      c.req.param("bankId"),
      query.take,
      query.skip
    );
    return c.json(costs.map((cost) => toCostResponse(cost as CostResponse)));
  });

  r.get("/:id", async (c) => {
    const result = await container.cost.get.execute(c.req.param("id"));
    if (!result) return c.json({ error: "Not found" }, 404);
    return c.json(toCostResponse(result as CostResponse));
  });

  r.patch("/:id", async (c) => {
    const body = updateCostBodySchema.parse(await c.req.json());
    const result = await container.cost.update.execute(c.req.param("id"), body);
    return c.json(toCostResponse(result as CostResponse));
  });

  r.delete("/:id", async (c) => {
    await container.cost.delete.execute(c.req.param("id"));
    return c.body(null, 204);
  });

  return r;
}
