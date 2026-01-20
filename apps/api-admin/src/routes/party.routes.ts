import { Hono } from "hono";
import { z } from "zod";
import type { buildContainer } from "../di/container.js";

const partyBodySchema = z.object({
  ssn: z.coerce.number().int().nonnegative(),
  name: z.string().min(1),
  number: z.coerce.number().int().nonnegative(),
  sphere: z.string().min(1),
  state: z.string().min(1),
  district: z.string().min(1)
});

const updatePartyBodySchema = partyBodySchema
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

export function partyRoutes(container: ReturnType<typeof buildContainer>) {
  const r = new Hono();

  r.post("/", async (c) => {
    const payload = partyBodySchema.parse(await c.req.json());
    const result = await container.party.create.execute(payload);
    return c.json(result, 201);
  });

  r.get("/", async (c) => {
    const query = listQuerySchema.parse(c.req.query() ?? {});
    const entries = await container.party.list.execute(query.take, query.skip);
    return c.json(entries);
  });

  r.get("/:id", async (c) => {
    const result = await container.party.get.execute(c.req.param("id"));
    if (!result) return c.json({ error: "Not found" }, 404);
    return c.json(result);
  });

  r.patch("/:id", async (c) => {
    const payload = updatePartyBodySchema.parse(await c.req.json());
    const result = await container.party.update.execute(c.req.param("id"), payload);
    return c.json(result);
  });

  r.delete("/:id", async (c) => {
    await container.party.delete.execute(c.req.param("id"));
    return c.body(null, 204);
  });

  return r;
}
