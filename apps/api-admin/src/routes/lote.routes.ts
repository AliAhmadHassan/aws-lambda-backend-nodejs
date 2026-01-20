import { Hono } from "hono";
import { z } from "zod";
import type { buildContainer } from "../di/container.js";
import { TypeOfRPA } from "@ext/domain";

const typeOfRpaSchema = z
  .enum([
    "ExpenseData",
    "DonationData",
    "Originating",
    "QualificationFlow",
    "SourceResource",
    "RegisterUser",
    "UserEnable"
  ])
  .transform((value) => TypeOfRPA[value as keyof typeof TypeOfRPA]);

const createLoteSchema = z.object({
  clientId: z.string().min(1),
  loginId: z.string().min(1),
  typeOfRPA: typeOfRpaSchema.optional()
});

const updateLoteSchema = createLoteSchema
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

export function loteRoutes(container: ReturnType<typeof buildContainer>) {
  const r = new Hono();

  r.post("/", async (c) => {
    const body = createLoteSchema.parse(await c.req.json());
    const result = await container.lote.create.execute(body);
    return c.json(result, 201);
  });

  r.get("/", async (c) => {
    const query = listQuerySchema.parse(c.req.query() ?? {});
    const lotes = await container.lote.list.execute(query.take, query.skip);
    return c.json(lotes);
  });

  r.get("/client/:clientId", async (c) => {
    const query = listQuerySchema.parse(c.req.query() ?? {});
    const lotes = await container.lote.listByClient.execute(
      c.req.param("clientId"),
      query.take,
      query.skip
    );
    return c.json(lotes);
  });

  r.get("/:id", async (c) => {
    const lote = await container.lote.get.execute(c.req.param("id"));
    if (!lote) return c.json({ error: "Not found" }, 404);
    return c.json(lote);
  });

  r.patch("/:id", async (c) => {
    const body = updateLoteSchema.parse(await c.req.json());
    const result = await container.lote.update.execute(c.req.param("id"), body);
    return c.json(result);
  });

  r.delete("/:id", async (c) => {
    await container.lote.delete.execute(c.req.param("id"));
    return c.body(null, 204);
  });

  return r;
}
