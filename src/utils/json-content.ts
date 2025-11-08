import type { z } from "@hono/zod-openapi";

export function jsonContent<
  T extends z.ZodUnion | z.ZodObject | z.ZodArray<z.ZodObject>,
>(schema: T, description: string) {
  return {
    content: {
      "application/json": {
        schema,
      },
    },
    description,
  };
}

function jsonContentRequired<
  T extends z.ZodUnion | z.ZodObject | z.ZodArray<z.ZodObject>,
>(schema: T, description: string) {
  return {
    ...jsonContent(schema, description),
    required: true,
  };
}

export default jsonContentRequired;
