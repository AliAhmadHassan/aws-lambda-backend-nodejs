import { Hono } from "hono";
import { z } from "zod";
import type { buildContainer } from "../di/container.js";
import {
  OriginOfResource,
  NatureOfResource,
  ReleaseType,
  TypeOfSourceResource
} from "@ext/domain";

const originOfResourceSchema = z
  .enum([
    "SpecialCampaignFinancingFund",
    "PartyFund",
    "OtherResources",
    "CampaignResources"
  ])
  .transform((value) => OriginOfResource[value as keyof typeof OriginOfResource]);

const natureOfResourceSchema = z
  .enum(["Financial", "Estimable"])
  .transform((value) => NatureOfResource[value as keyof typeof NatureOfResource]);

const releaseTypeSchema = z
  .enum(["Revenue"])
  .transform((value) => ReleaseType[value as keyof typeof ReleaseType]);

const typeOfSourceResourceSchema = z
  .enum(["PessoasFisicas"])
  .transform((value) => TypeOfSourceResource[value as keyof typeof TypeOfSourceResource]);

const sourceResourceBodySchema = z.object({
  loteId: z.string().min(1),
  releaseType: releaseTypeSchema,
  entryDate: z.coerce.date(),
  value: z.coerce.number().nonnegative(),
  originOfResource: originOfResourceSchema,
  natureOfResource: natureOfResourceSchema,
  typeOfSourceResource: typeOfSourceResourceSchema,
  ssnOrEin: z.coerce.number().int().nonnegative(),
  name: z.string().min(1),
  revenueClassification: z.string().min(1),
  voterRegistrationCard: z.string().min(1),
  donationReceiptNo: z.string().min(1),
  typeOfResource: z.string().min(1),
  type: z.string().min(1),
  bankDataId: z.string().min(1),
  exercise: z.coerce.number().int().nonnegative(),
  accountProvider: z.string().min(1)
});

const updateSourceResourceBodySchema = sourceResourceBodySchema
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

export function sourceResourceRoutes(container: ReturnType<typeof buildContainer>) {
  const r = new Hono();

  r.post("/", async (c) => {
    const payload = sourceResourceBodySchema.parse(await c.req.json());
    const result = await container.sourceResource.create.execute(payload);
    return c.json(result, 201);
  });

  r.get("/", async (c) => {
    const query = listQuerySchema.parse(c.req.query() ?? {});
    const entries = await container.sourceResource.list.execute(query.take, query.skip);
    return c.json(entries);
  });

  r.get("/lote/:loteId", async (c) => {
    const query = listQuerySchema.parse(c.req.query() ?? {});
    const entries = await container.sourceResource.listByLote.execute(
      c.req.param("loteId"),
      query.take,
      query.skip
    );
    return c.json(entries);
  });

  r.get("/bank/:bankDataId", async (c) => {
    const query = listQuerySchema.parse(c.req.query() ?? {});
    const entries = await container.sourceResource.listByBankData.execute(
      c.req.param("bankDataId"),
      query.take,
      query.skip
    );
    return c.json(entries);
  });

  r.get("/:id", async (c) => {
    const result = await container.sourceResource.get.execute(c.req.param("id"));
    if (!result) return c.json({ error: "Not found" }, 404);
    return c.json(result);
  });

  r.patch("/:id", async (c) => {
    const payload = updateSourceResourceBodySchema.parse(await c.req.json());
    const result = await container.sourceResource.update.execute(c.req.param("id"), payload);
    return c.json(result);
  });

  r.delete("/:id", async (c) => {
    await container.sourceResource.delete.execute(c.req.param("id"));
    return c.body(null, 204);
  });

  return r;
}
