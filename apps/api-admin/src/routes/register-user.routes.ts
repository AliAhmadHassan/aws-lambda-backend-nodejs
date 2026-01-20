import { Hono } from "hono";
import { z } from "zod";
import type { buildContainer } from "../di/container.js";

const registerUserBodySchema = z.object({
  loteId: z.string().min(1),
  year: z.coerce.number().int().nonnegative(),
  accountabilityPeriodFrom: z.string().min(1),
  accountabilityPeriodTo: z.string().min(1),
  email: z.string().email(),
  password: z.string().min(8),
  partyId: z.string().min(1),
  presidentId: z.string().min(1)
});

const updateRegisterUserBodySchema = registerUserBodySchema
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

export function registerUserRoutes(container: ReturnType<typeof buildContainer>) {
  const r = new Hono();

  r.post("/", async (c) => {
    const payload = registerUserBodySchema.parse(await c.req.json());
    const result = await container.registerUser.create.execute(payload);
    return c.json(result, 201);
  });

  r.get("/", async (c) => {
    const query = listQuerySchema.parse(c.req.query() ?? {});
    const entries = await container.registerUser.list.execute(query.take, query.skip);
    return c.json(entries);
  });

  r.get("/lote/:loteId", async (c) => {
    const query = listQuerySchema.parse(c.req.query() ?? {});
    const entries = await container.registerUser.listByLote.execute(
      c.req.param("loteId"),
      query.take,
      query.skip
    );
    return c.json(entries);
  });

  r.get("/:id", async (c) => {
    const result = await container.registerUser.get.execute(c.req.param("id"));
    if (!result) return c.json({ error: "Not found" }, 404);
    return c.json(result);
  });

  r.patch("/:id", async (c) => {
    const payload = updateRegisterUserBodySchema.parse(await c.req.json());
    const result = await container.registerUser.update.execute(c.req.param("id"), payload);
    return c.json(result);
  });

  r.delete("/:id", async (c) => {
    await container.registerUser.delete.execute(c.req.param("id"));
    return c.body(null, 204);
  });

  return r;
}
