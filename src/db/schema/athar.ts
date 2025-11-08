import { int, sqliteTable, text } from "drizzle-orm/sqlite-core";
import { createSelectSchema } from "drizzle-zod";
import { createdUpdated } from "./common";

export const atharTable = sqliteTable("athar", {
  id: int().primaryKey({ autoIncrement: true }),
  nilai: int().notNull(),
  tanggal: text().notNull(),
  ...createdUpdated,
});

export const atharSelectSchema = createSelectSchema(atharTable);
