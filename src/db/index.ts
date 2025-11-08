import { drizzle } from "drizzle-orm/libsql";
import env from "@/env";
import * as athar from "./schema/athar";
import * as auth from "./schema/auth";

export const db = drizzle({
  connection: {
    url: env.DATABASE_URL,
    authToken: env.DATABASE_AUTH_TOKEN,
  },
  schema: {
    ...auth,
    ...athar,
  },
  casing: "snake_case",
});
