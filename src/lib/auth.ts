import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { openAPI } from "better-auth/plugins";
import { db } from "@/db";

export const auth = betterAuth({
  database: drizzleAdapter(db, {
    provider: "sqlite",
  }),
  emailAndPassword: {
    enabled: true,
    autoSignIn: false,
    minPasswordLength: 1,
  },
  advanced: {
    database: {
      generateId: false,
      useNumberId: true,
    },
  },
  plugins: [
    openAPI(),
  ],
  user: {
    modelName: "userTable",
  },
});
