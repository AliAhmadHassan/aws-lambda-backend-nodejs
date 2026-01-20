import { Hono } from "hono";
import { z } from "zod";
import type { buildContainer } from "../di/container.js";

const createDonationDataBodySchema = z.object({
  loteId: z.string().min(1),
  externalId: z.coerce.number().int().nonnegative(),
  presidentId: z.string().min(1),
  accountant: z.string().min(1),
  accountantYear: z.coerce.number().int().positive(),
  receipt: z.string().min(1),
  documentDataId: z.string().min(1),
  donationCostId: z.string().min(1),
  providerDataId: z.string().min(1),
  expenseClassificationId: z.string().min(1)
});

const updateDonationDataBodySchema = createDonationDataBodySchema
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

type DonationDataResponse = {
  id: string;
  loteId: string;
  externalId: number;
  presidentId: string;
  accountant: string;
  accountantYear: number;
  receipt: string;
  documentDataId: string;
  donationCostId: string;
  providerDataId: string;
  expenseClassificationId: string;
};

const toDonationDataResponse = (donationData: DonationDataResponse) => ({
  id: donationData.id,
  loteId: donationData.loteId,
  externalId: donationData.externalId,
  presidentId: donationData.presidentId,
  accountant: donationData.accountant,
  accountantYear: donationData.accountantYear,
  receipt: donationData.receipt,
  documentDataId: donationData.documentDataId,
  donationCostId: donationData.donationCostId,
  providerDataId: donationData.providerDataId,
  expenseClassificationId: donationData.expenseClassificationId
});

export function donationDataRoutes(container: ReturnType<typeof buildContainer>) {
  const r = new Hono();

  r.post("/", async (c) => {
    const body = createDonationDataBodySchema.parse(await c.req.json());
    const result = await container.donationData.create.execute(body);
    return c.json(toDonationDataResponse(result as DonationDataResponse), 201);
  });

  r.get("/", async (c) => {
    const query = listQuerySchema.parse(c.req.query() ?? {});
    const donationDataCollection = await container.donationData.list.execute(query.take, query.skip);
    return c.json(
      donationDataCollection.map((donationData) => toDonationDataResponse(donationData as DonationDataResponse))
    );
  });

  r.get("/lote/:loteId", async (c) => {
    const query = listQuerySchema.parse(c.req.query() ?? {});
    const donationDataCollection = await container.donationData.listByLote.execute(
      c.req.param("loteId"),
      query.take,
      query.skip
    );
    return c.json(
      donationDataCollection.map((donationData) => toDonationDataResponse(donationData as DonationDataResponse))
    );
  });

  r.get("/:id", async (c) => {
    const result = await container.donationData.get.execute(c.req.param("id"));
    if (!result) return c.json({ error: "Not found" }, 404);
    return c.json(toDonationDataResponse(result as DonationDataResponse));
  });

  r.patch("/:id", async (c) => {
    const body = updateDonationDataBodySchema.parse(await c.req.json());
    const result = await container.donationData.update.execute(c.req.param("id"), body);
    return c.json(toDonationDataResponse(result as DonationDataResponse));
  });

  r.delete("/:id", async (c) => {
    await container.donationData.delete.execute(c.req.param("id"));
    return c.body(null, 204);
  });

  return r;
}
