import { Hono } from "hono";
import { handleHttpError } from "./http/errors.js";

export function createHttpApp() {
  const app = new Hono();

  app.onError((err, c) => handleHttpError(err, c));

  app.use("*", async (c, next) => {
    console.log("REQ", c.req.method, c.req.path);
    return next();
  });

  return app;
}
