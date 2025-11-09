import { drizzle } from "drizzle-orm/libsql";
import env from "@/env";
import * as athar from "./schema/athar";
import * as auth from "./schema/auth";
import * as saham from "./schema/saham";

export const db = drizzle({
  connection: {
    url: env.DATABASE_URL,
    authToken: env.DATABASE_AUTH_TOKEN,
  },
  schema: {
    ...auth,
    ...athar,
    ...saham,
  },
  casing: "snake_case",
});
