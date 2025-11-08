import type { CreateRoute, GetOneRoute, ListRoute, PatchRoute, RemoveRoute } from "./athar.routes";
import type { AppRouterHandler } from "@/lib/types";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { atharTable } from "@/db/schema/athar";
import * as HttpCode from "@/utils/http-status-codes";

export const list: AppRouterHandler<ListRoute> = async (c) => {
  const data = await db.query.atharTable.findMany({
    columns: { id: true, nilai: true, tanggal: true },
  });

  return c.json(data);
};

export const create: AppRouterHandler<CreateRoute> = async (c) => {
  const body = c.req.valid("json");

  const [inserted] = await db.insert(atharTable).values(body).returning();

  return c.json(inserted, HttpCode.CREATED);
};

export const getOne: AppRouterHandler<GetOneRoute> = async (c) => {
  const { id } = c.req.valid("param");

  const data = await db.query.atharTable.findFirst({
    where: eq(atharTable.id, id),
    columns: { id: true, nilai: true, tanggal: true },
  });

  if (!data) {
    return c.json({ message: "Not Found" }, HttpCode.NOT_FOUND);
  }

  return c.json(data, HttpCode.OK);
};

export const patch: AppRouterHandler<PatchRoute> = async (c) => {
  const { id } = c.req.valid("param");
  const body = c.req.valid("json");

  const [data] = await db.update(atharTable).set(body).where(eq(atharTable.id, id)).returning();

  if (!data) {
    return c.json({ message: "Not Found" }, HttpCode.NOT_FOUND);
  }

  return c.json(data, HttpCode.OK);
};

export const remove: AppRouterHandler<RemoveRoute> = async (c) => {
  const { id } = c.req.valid("param");

  const result = await db.delete(atharTable).where(eq(atharTable.id, id));

  if (result.rowsAffected === 0) {
    return c.json({ message: "Not Found" }, HttpCode.NOT_FOUND);
  }

  return c.body(null, HttpCode.NO_CONTENT);
};
