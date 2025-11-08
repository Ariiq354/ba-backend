import { int } from "drizzle-orm/sqlite-core";

export const createdUpdated = {
  createdAt: int({ mode: "timestamp" }).notNull().$defaultFn(() => new Date()),
  updatedAt: int({ mode: "timestamp" }).notNull().$defaultFn(() => new Date()).$onUpdate(() => new Date()),
};
