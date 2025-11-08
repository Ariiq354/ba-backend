import { config } from "dotenv";
import { z } from "zod";

config({ quiet: true });

const EnvSchema = z.object({
  NODE_ENV: z.string().default("development"),
  PORT: z.coerce.number().default(3000),
  LOG_LEVEL: z.enum(["fatal", "error", "warn", "info", "debug", "trace"]),
  DATABASE_URL: z.string(),
  DATABASE_AUTH_TOKEN: z.string().optional(),
  BETTER_AUTH_SECRET: z.string(),
  BETTER_AUTH_URL: z.string(),
}).superRefine((input, ctx) => {
  if (input.NODE_ENV === "production" && !input.DATABASE_AUTH_TOKEN) {
    ctx.addIssue({
      code: "invalid_type",
      expected: "string",
      received: undefined,
      path: ["DATABASE_AUTH_TOKEN"],
      message: "Must be set when NODE_ENV is 'production'",
    });
  }
});

export type env = z.infer<typeof EnvSchema>;

// eslint-disable-next-line node/prefer-global/process
const result = EnvSchema.safeParse(process.env);

if (!result.success) {
  const fieldErrors = Object.fromEntries(
    result.error.issues.map(issue => [issue.path.join("."), issue.message]),
  );
  console.error("❌ Invalid env:");
  console.error(fieldErrors);
  // eslint-disable-next-line node/prefer-global/process
  process.exit(1);
}

export default result.data!;
