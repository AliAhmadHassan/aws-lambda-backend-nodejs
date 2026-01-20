import { Hono } from "hono";
import { z } from "zod";
import type { buildContainer } from "../di/container.js";
import { TypeOfProvider } from "@ext/domain";

const typeOfProviderSchema = z
  .enum(["PhysicalPerson", "Company", "Candidato", "Partido"])
  .transform((value) => TypeOfProvider[value as keyof typeof TypeOfProvider]);

const providerBodySchema = z.object({
  typeOfProvider: typeOfProviderSchema,
  sSN: z.coerce.number().int().nonnegative(),
  personName: z.string().min(1)
});

const updateProviderBodySchema = providerBodySchema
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

export function providerDataRoutes(container: ReturnType<typeof buildContainer>) {
  const r = new Hono();

  r.post("/", async (c) => {
    const payload = providerBodySchema.parse(await c.req.json());
    const result = await container.providerData.create.execute(payload);
    return c.json(result, 201);
  });

  r.get("/", async (c) => {
    const query = listQuerySchema.parse(c.req.query() ?? {});
    const entries = await container.providerData.list.execute(query.take, query.skip);
    return c.json(entries);
  });

  r.get("/:id", async (c) => {
    const result = await container.providerData.get.execute(c.req.param("id"));
    if (!result) return c.json({ error: "Not found" }, 404);
    return c.json(result);
  });

  r.patch("/:id", async (c) => {
    const payload = updateProviderBodySchema.parse(await c.req.json());
    const result = await container.providerData.update.execute(c.req.param("id"), payload);
    return c.json(result);
  });

  r.delete("/:id", async (c) => {
    await container.providerData.delete.execute(c.req.param("id"));
    return c.body(null, 204);
  });

  return r;
}
