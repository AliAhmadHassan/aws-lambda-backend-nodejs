import { Hono } from "hono";
import { z } from "zod";
import type { buildContainer } from "../di/container.js";
import { TypeOfPhone } from "@ext/domain";

const typeOfPhoneSchema = z
  .enum(["Residential", "Commercial", "Mobile"])
  .transform((value) => TypeOfPhone[value as keyof typeof TypeOfPhone]);

const phoneBodySchema = z.object({
  typeOfPhone: typeOfPhoneSchema,
  dDI: z.coerce.number().int().nonnegative(),
  dDD: z.coerce.number().int().nonnegative(),
  phoneNumber: z.coerce.number().int().nonnegative()
});

const updatePhoneBodySchema = phoneBodySchema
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

export function phoneRoutes(container: ReturnType<typeof buildContainer>) {
  const r = new Hono();

  r.post("/", async (c) => {
    const payload = phoneBodySchema.parse(await c.req.json());
    const result = await container.phone.create.execute(payload);
    return c.json(result, 201);
  });

  r.get("/", async (c) => {
    const query = listQuerySchema.parse(c.req.query() ?? {});
    const entries = await container.phone.list.execute(query.take, query.skip);
    return c.json(entries);
  });

  r.get("/:id", async (c) => {
    const result = await container.phone.get.execute(c.req.param("id"));
    if (!result) return c.json({ error: "Not found" }, 404);
    return c.json(result);
  });

  r.patch("/:id", async (c) => {
    const payload = updatePhoneBodySchema.parse(await c.req.json());
    const result = await container.phone.update.execute(c.req.param("id"), payload);
    return c.json(result);
  });

  r.delete("/:id", async (c) => {
    await container.phone.delete.execute(c.req.param("id"));
    return c.body(null, 204);
  });

  return r;
}
