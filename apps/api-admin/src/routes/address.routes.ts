import { Hono } from "hono";
import { z } from "zod";
import type { buildContainer } from "../di/container.js";
import { TypeOfAddress } from "@ext/domain";

const typeOfAddressSchema = z
  .enum(["Residential", "Commercial"])
  .transform((value) => TypeOfAddress[value as keyof typeof TypeOfAddress]);

const addressBodySchema = z.object({
  typeOfAddress: typeOfAddressSchema,
  street: z.string().min(1),
  addressNumber: z.coerce.number().int().nonnegative(),
  complement: z
    .string()
    .nullable()
    .optional()
    .transform((value) => value ?? undefined),
  state: z.string().min(1),
  county: z.string().min(1),
  zipcode: z.coerce.number().int().nonnegative()
});

const updateAddressBodySchema = addressBodySchema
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

type AddressResponse = {
  id: string;
  typeOfAddress: TypeOfAddress;
  street: string;
  addressNumber: number;
  complement?: string;
  state: string;
  county: string;
  zipcode: number;
};

const toAddressResponse = (address: AddressResponse) => ({
  id: address.id,
  typeOfAddress: TypeOfAddress[address.typeOfAddress],
  street: address.street,
  addressNumber: address.addressNumber,
  complement: address.complement ?? undefined,
  state: address.state,
  county: address.county,
  zipcode: address.zipcode
});

export function addressRoutes(container: ReturnType<typeof buildContainer>) {
  const r = new Hono();

  r.post("/", async (c) => {
    const body = addressBodySchema.parse(await c.req.json());
    const result = await container.address.create.execute(body);
    return c.json(toAddressResponse(result as AddressResponse), 201);
  });

  r.get("/", async (c) => {
    const query = listQuerySchema.parse(c.req.query() ?? {});
    const addresses = await container.address.list.execute(query.take, query.skip);
    return c.json(addresses.map((address) => toAddressResponse(address as AddressResponse)));
  });

  r.get("/:id", async (c) => {
    const result = await container.address.get.execute(c.req.param("id"));
    if (!result) return c.json({ error: "Not found" }, 404);
    return c.json(toAddressResponse(result as AddressResponse));
  });

  r.patch("/:id", async (c) => {
    const body = updateAddressBodySchema.parse(await c.req.json());
    const result = await container.address.update.execute(c.req.param("id"), body);
    return c.json(toAddressResponse(result as AddressResponse));
  });

  r.delete("/:id", async (c) => {
    await container.address.delete.execute(c.req.param("id"));
    return c.body(null, 204);
  });

  return r;
}
