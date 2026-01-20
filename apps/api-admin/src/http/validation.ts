import type { Context } from "hono";
import type { ZodSchema, ZodTypeAny } from "zod";

export async function validateBody<T extends ZodTypeAny>(schema: ZodSchema<T>, c: Context) {
  const payload = await c.req.json();
  return schema.parse(payload);
}

export function validateQuery<T extends ZodTypeAny>(schema: ZodSchema<T>, c: Context) {
  const query = c.req.query() ?? {};
  return schema.parse(query);
}
