import type { Context } from "hono";
import { ContentfulStatusCode } from "hono/utils/http-status";
import { ZodError } from "zod";

export class HttpError extends Error {
  constructor(public status: ContentfulStatusCode, message: string, public details?: unknown) {
    super(message);
    Object.setPrototypeOf(this, HttpError.prototype);
  }
}

export function handleHttpError(err: unknown, c: Context) {
  if (err instanceof HttpError) {
    return c.json({ error: err.message, details: err.details }, { status: err.status });
  }

  if (err instanceof ZodError) {
    const issues = err.issues.map((issue) => ({
      message: issue.message,
      path: issue.path.join(".") || undefined
    }));
    return c.json({ error: "Validation failed", issues }, { status: 400 });
  }

  console.error("UNHANDLED_ERROR:", err);
  return c.json({ error: "Internal Server Error" }, { status: 500 });
}
