import { Hono } from "hono";
import { z } from "zod";
import type { buildContainer } from "../di/container.js";
import { TypeOfDocument } from "@ext/domain";

const documentTypeSchema = z
  .enum(["Ticket", "Contract", "FiscalDocument", "Invoice", "Others", "Receipt"])
  .transform((value) => TypeOfDocument[value as keyof typeof TypeOfDocument]);

const createDocumentDataBodySchema = z.object({
  typeOfDocument: documentTypeSchema,
  description: z.string().min(1),
  documentNumber: z.string().min(1),
  dateOfEmission: z
    .coerce
    .date()
    .nullable()
    .optional()
    .transform((value)=> value ?? undefined),
  totalDocumentAmount: z.coerce.number().nonnegative(),
  aIDFNumber: z.string().min(1),
  year: z.coerce.number().int().positive()
});

const updateDocumentDataBodySchema = createDocumentDataBodySchema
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

type DocumentDataResponse = {
  id: string;
  typeOfDocument: TypeOfDocument;
  description: string;
  documentNumber: string;
  dateOfEmission: Date | undefined;
  totalDocumentAmount: number;
  aIDFNumber: string;
  year: number;
};

const toDocumentDataResponse = (documentData: DocumentDataResponse) => ({
  id: documentData.id,
  typeOfDocument: TypeOfDocument[documentData.typeOfDocument],
  description: documentData.description,
  documentNumber: documentData.documentNumber,
  dateOfEmission: documentData.dateOfEmission ?? undefined,
  totalDocumentAmount: documentData.totalDocumentAmount,
  aIDFNumber: documentData.aIDFNumber,
  year: documentData.year
});

export function documentDataRoutes(container: ReturnType<typeof buildContainer>) {
  const r = new Hono();

  r.post("/", async (c) => {
    const body = createDocumentDataBodySchema.parse(await c.req.json());
    const result = await container.documentData.create.execute(body);
    return c.json(result, 201);
  });

  r.get("/", async (c) => {
    const query = listQuerySchema.parse(c.req.query() ?? {});
    const documents = await container.documentData.list.execute(query.take, query.skip);
    return c.json(documents.map((doc) => toDocumentDataResponse(doc as DocumentDataResponse)));
  });

  r.get("/:id", async (c) => {
    const documentData = await container.documentData.get.execute(c.req.param("id"));
    if (!documentData) return c.json({ error: "Not found" }, 404);
    return c.json(toDocumentDataResponse(documentData as DocumentDataResponse));
  });

  r.patch("/:id", async (c) => {
    const body = updateDocumentDataBodySchema.parse(await c.req.json());
    const result = await container.documentData.update.execute(c.req.param("id"), body);
    return c.json(toDocumentDataResponse(result));
  });

  r.delete("/:id", async (c) => {
    await container.documentData.delete.execute(c.req.param("id"));
    return c.body(null, 204);
  });

  return r;
}
