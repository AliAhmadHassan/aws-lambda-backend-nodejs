import { Hono } from "hono";
import { z } from "zod";
import type { buildContainer } from "../di/container.js";

const bankDataBodySchema = z.object({
  bankAccount: z
    .string()
    .nullable()
    .optional()
    .transform((value) => value ?? undefined),
  bankStatementDocumentNumber: z
    .string()
    .nullable()
    .optional()
    .transform((value) => value ?? undefined),
  bank: z
    .string()
    .nullable()
    .optional()
    .transform((value) => value ?? undefined),
  agency: z.coerce.number().int().nonnegative(),
  agencyDigit: z.coerce.number().int().nonnegative(),
  currentAccount: z.coerce.number().int().nonnegative(),
  currentAccountDigit: z.coerce.number().int().nonnegative()
});

const updateBankDataBodySchema = bankDataBodySchema.partial().refine((payload) => Object.keys(payload).length > 0, {
  message: "At least one field must be provided"
});

const listQuerySchema = z.object({
  take: z
    .preprocess((value) => (value ? Number(value) : undefined), z.number().int().positive().optional()),
  skip: z
    .preprocess((value) => (value ? Number(value) : undefined), z.number().int().nonnegative().optional())
});

type BankDataResponse = {
  id: string;
  bankAccount: string | undefined;
  bankStatementDocumentNumber: string | undefined;
  bank: string | undefined;
  agency: number;
  agencyDigit: number;
  currentAccount: number;
  currentAccountDigit: number;
};

const toBankDataResponse = (bankData: BankDataResponse) => ({
  id: bankData.id,
  bankAccount: bankData.bankAccount ?? undefined,
  bankStatementDocumentNumber: bankData.bankStatementDocumentNumber ?? undefined,
  bank: bankData.bank ?? undefined,
  agency: bankData.agency,
  agencyDigit: bankData.agencyDigit,
  currentAccount: bankData.currentAccount,
  currentAccountDigit: bankData.currentAccountDigit
});

export function bankDataRoutes(container: ReturnType<typeof buildContainer>) {
  const r = new Hono();

  r.post("/", async (c) => {
    const body = bankDataBodySchema.parse(await c.req.json());
    const result = await container.bankData.create.execute(body);
    return c.json(result, 201);
  });

  r.get("/", async (c) => {
    const query = listQuerySchema.parse(c.req.query() ?? {});
    const bankDataCollection = await container.bankData.list.execute(query.take, query.skip);
    return c.json(bankDataCollection.map((bankData) => toBankDataResponse(bankData as BankDataResponse)));
  });

  r.get("/:id", async (c) => {
    const result = await container.bankData.get.execute(c.req.param("id"));
    if (!result) return c.json({ error: "Not found" }, 404);
    return c.json(toBankDataResponse(result as BankDataResponse));
  });

  r.patch("/:id", async (c) => {
    const body = updateBankDataBodySchema.parse(await c.req.json());
    const result = await container.bankData.update.execute(c.req.param("id"), body);
    return c.json(toBankDataResponse(result));
  });

  r.delete("/:id", async (c) => {
    await container.bankData.delete.execute(c.req.param("id"));
    return c.body(null, 204);
  });

  return r;
}
