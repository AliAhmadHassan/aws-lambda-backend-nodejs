import { Hono } from "hono";
import { z } from "zod";
import type { buildContainer } from "../di/container.js";
import {
  OriginOfResource,
  NatureOfResource,
  TypeOfPayment,
  TypeOfTransfer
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

const typeOfPaymentSchema = z
  .enum(["Check", "InCash", "DebitTransferBoletoPIX"])
  .transform((value) => TypeOfPayment[value as keyof typeof TypeOfPayment]);

const typeOfTransferSchema = z
  .enum(["TedOrDoc", "ElectronicTransferOfValues", "Pix"])
  .transform((value) => TypeOfTransfer[value as keyof typeof TypeOfTransfer]);

const paymentRegisterBodySchema = z.object({
  paymentDate: z.coerce.date(),
  originOfResource: originOfResourceSchema,
  natureOfResource: natureOfResourceSchema,
  typeOfPayment: typeOfPaymentSchema,
  typeOfTransfer: typeOfTransferSchema,
  paymentDocumentNumber: z.string().min(1),
  amountOfPaymentDocument: z.coerce.number().nonnegative(),
  discount: z.coerce.number().nonnegative(),
  fees: z.coerce.number().nonnegative(),
  penalty: z.coerce.number().nonnegative(),
  launchNumber: z.string().min(1),
  bankDataId: z.string().min(1)
});

const updatePaymentRegisterBodySchema = paymentRegisterBodySchema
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

export function paymentRegisterRoutes(container: ReturnType<typeof buildContainer>) {
  const r = new Hono();

  r.post("/", async (c) => {
    const payload = paymentRegisterBodySchema.parse(await c.req.json());
    const result = await container.paymentRegister.create.execute(payload);
    return c.json(result, 201);
  });

  r.get("/", async (c) => {
    const query = listQuerySchema.parse(c.req.query() ?? {});
    const entries = await container.paymentRegister.list.execute(query.take, query.skip);
    return c.json(entries);
  });

  r.get("/bank/:bankId", async (c) => {
    const query = listQuerySchema.parse(c.req.query() ?? {});
    const entries = await container.paymentRegister.listByBank.execute(
      c.req.param("bankId"),
      query.take,
      query.skip
    );
    return c.json(entries);
  });

  r.get("/:id", async (c) => {
    const result = await container.paymentRegister.get.execute(c.req.param("id"));
    if (!result) return c.json({ error: "Not found" }, 404);
    return c.json(result);
  });

  r.patch("/:id", async (c) => {
    const payload = updatePaymentRegisterBodySchema.parse(await c.req.json());
    const result = await container.paymentRegister.update.execute(c.req.param("id"), payload);
    return c.json(result);
  });

  r.delete("/:id", async (c) => {
    await container.paymentRegister.delete.execute(c.req.param("id"));
    return c.body(null, 204);
  });

  return r;
}
