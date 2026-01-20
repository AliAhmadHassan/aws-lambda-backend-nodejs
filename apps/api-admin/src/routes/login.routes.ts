import { Hono } from "hono";
import { z } from "zod";
import type { buildContainer } from "../di/container.js";

const createLoginSchema = z.object({
  userName: z.string().min(1),
  password: z.string().min(1)
});

const updateLoginSchema = createLoginSchema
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

export function loginRoutes(container: ReturnType<typeof buildContainer>) {
  const r = new Hono();

  r.post("/", async (c) => {
    const payload = createLoginSchema.parse(await c.req.json());
    const result = await container.login.create.execute(payload);
    return c.json(result, 201);
  });

  r.get("/", async (c) => {
    const query = listQuerySchema.parse(c.req.query() ?? {});
    const entries = await container.login.list.execute(query.take, query.skip);
    return c.json(entries);
  });

  r.get("/:id", async (c) => {
    const result = await container.login.get.execute(c.req.param("id"));
    if (!result) return c.json({ error: "Not found" }, 404);
    return c.json(result);
  });

  r.patch("/:id", async (c) => {
    const payload = updateLoginSchema.parse(await c.req.json());
    const result = await container.login.update.execute(c.req.param("id"), payload);
    return c.json(result);
  });

  r.delete("/:id", async (c) => {
    await container.login.delete.execute(c.req.param("id"));
    return c.body(null, 204);
  });

  return r;
}
