import { Hono } from "hono";
import { z } from "zod";
import type { buildContainer } from "../di/container.js";

const originatingBodySchema = z.object({
  loteId: z.string().min(1),
  transaction: z.string().min(1),
  name: z.string().min(1),
  sSN: z.coerce.number().nonnegative(),
  forward: z.coerce.number().nonnegative(),
  receipt: z.string().min(1),
  value: z.coerce.number().nonnegative(),
  invoice: z.string().min(1)
});

const updateOriginatingBodySchema = originatingBodySchema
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

export function originatingRoutes(container: ReturnType<typeof buildContainer>) {
  const r = new Hono();

  r.post("/", async (c) => {
    const payload = originatingBodySchema.parse(await c.req.json());
    const result = await container.originating.create.execute(payload);
    return c.json(result, 201);
  });

  r.get("/", async (c) => {
    const query = listQuerySchema.parse(c.req.query() ?? {});
    const entries = await container.originating.list.execute(query.take, query.skip);
    return c.json(entries);
  });

  r.get("/lote/:loteId", async (c) => {
    const query = listQuerySchema.parse(c.req.query() ?? {});
    const entries = await container.originating.listByLote.execute(
      c.req.param("loteId"),
      query.take,
      query.skip
    );
    return c.json(entries);
  });

  r.get("/:id", async (c) => {
    const result = await container.originating.get.execute(c.req.param("id"));
    if (!result) return c.json({ error: "Not found" }, 404);
    return c.json(result);
  });

  r.patch("/:id", async (c) => {
    const payload = updateOriginatingBodySchema.parse(await c.req.json());
    const result = await container.originating.update.execute(c.req.param("id"), payload);
    return c.json(result);
  });

  r.delete("/:id", async (c) => {
    await container.originating.delete.execute(c.req.param("id"));
    return c.body(null, 204);
  });

  return r;
}
