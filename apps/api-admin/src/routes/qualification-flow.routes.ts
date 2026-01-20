import { Hono } from "hono";
import { z } from "zod";
import type { buildContainer } from "../di/container.js";

const qualificationFlowBodySchema = z.object({
  loteId: z.string().min(1),
  partyId: z.string().min(1),
  exercise: z.coerce.number().nonnegative(),
  periodOfAccountabilityFrom: z.coerce.date(),
  periodOfAccountabilityTo: z.coerce.date(),
  qualificationType: z.string().min(1),
  presidentId: z.string().min(1),
  activateKey: z.string().min(1)
});

const updateQualificationFlowBodySchema = qualificationFlowBodySchema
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

export function qualificationFlowRoutes(container: ReturnType<typeof buildContainer>) {
  const r = new Hono();

  r.post("/", async (c) => {
    const payload = qualificationFlowBodySchema.parse(await c.req.json());
    const result = await container.qualificationFlow.create.execute(payload);
    return c.json(result, 201);
  });

  r.get("/", async (c) => {
    const query = listQuerySchema.parse(c.req.query() ?? {});
    const entries = await container.qualificationFlow.list.execute(query.take, query.skip);
    return c.json(entries);
  });

  r.get("/lote/:loteId", async (c) => {
    const query = listQuerySchema.parse(c.req.query() ?? {});
    const entries = await container.qualificationFlow.listByLote.execute(
      c.req.param("loteId"),
      query.take,
      query.skip
    );
    return c.json(entries);
  });

  r.get("/:id", async (c) => {
    const result = await container.qualificationFlow.get.execute(c.req.param("id"));
    if (!result) return c.json({ error: "Not found" }, 404);
    return c.json(result);
  });

  r.patch("/:id", async (c) => {
    const payload = updateQualificationFlowBodySchema.parse(await c.req.json());
    const result = await container.qualificationFlow.update.execute(c.req.param("id"), payload);
    return c.json(result);
  });

  r.delete("/:id", async (c) => {
    await container.qualificationFlow.delete.execute(c.req.param("id"));
    return c.body(null, 204);
  });

  return r;
}
