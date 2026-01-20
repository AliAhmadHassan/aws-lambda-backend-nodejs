import { Hono } from "hono";
import { z } from "zod";
import type { buildContainer } from "../di/container.js";

const createUserEnableBodySchema = z.object({
  loteId: z.string().min(1),
  exercise: z.coerce.number().int().nonnegative(),
  presidentId: z.string().min(1),
  partyId: z.string().min(1),
  sSN: z.coerce.number().int().nonnegative(),
  voterId: z.coerce.number().int().nonnegative(),
  name: z.string().min(1),
  profile: z.string().min(1),
  activateKey: z.string().min(1),
  oldPassword: z.string().min(1),
  newPassword: z.string().min(1),
  email: z.string().email(),
  alternativeEmail: z.string().email(),
  dOB: z.coerce.date(),
  addressId: z.string().min(1),
  phoneId: z.string().min(1),
  pDFPath: z.string().min(1)
});

const updateUserEnableBodySchema = createUserEnableBodySchema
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

export function userEnableRoutes(container: ReturnType<typeof buildContainer>) {
  const r = new Hono();

  r.post("/", async (c) => {
    const payload = createUserEnableBodySchema.parse(await c.req.json());
    const result = await container.userEnable.create.execute(payload);
    return c.json(result, 201);
  });

  r.get("/", async (c) => {
    const query = listQuerySchema.parse(c.req.query() ?? {});
    const entries = await container.userEnable.list.execute(query.take, query.skip);
    return c.json(entries);
  });

  r.get("/lote/:loteId", async (c) => {
    const query = listQuerySchema.parse(c.req.query() ?? {});
    const entries = await container.userEnable.listByLote.execute(
      c.req.param("loteId"),
      query.take,
      query.skip
    );
    return c.json(entries);
  });

  r.get("/:id", async (c) => {
    const result = await container.userEnable.get.execute(c.req.param("id"));
    if (!result) return c.json({ error: "Not found" }, 404);
    return c.json(result);
  });

  r.patch("/:id", async (c) => {
    const payload = updateUserEnableBodySchema.parse(await c.req.json());
    const result = await container.userEnable.update.execute(c.req.param("id"), payload);
    return c.json(result);
  });

  r.delete("/:id", async (c) => {
    await container.userEnable.delete.execute(c.req.param("id"));
    return c.body(null, 204);
  });

  return r;
}
