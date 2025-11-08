import { z } from "@hono/zod-openapi";

export function createMessageObjectSchema(exampleMessage: string = "Hello World") {
  return z.object({
    message: z.string(),
  }).openapi({
    example: {
      message: exampleMessage,
    },
  });
}

export const notFoundSchema = createMessageObjectSchema("Not Found");

export function createErrorSchema<T extends z.ZodUnion | z.ZodObject | z.ZodArray<z.ZodObject>>(schema: T) {
  let testValue: unknown;

  if (schema instanceof z.ZodArray) {
    const element = schema.element;
    testValue = [element instanceof z.ZodString ? 123 : "invalid"];
  }
  else {
    testValue = {};
  }

  const { error } = schema.safeParse(testValue);

  const example = error
    ? {
        name: error.name,
        issues: error.issues.map((issue: z.core.$ZodIssue) => ({
          code: issue.code,
          path: issue.path,
          message: issue.message,
        })),
      }
    : {
        name: "ZodError",
        issues: [
          {
            code: "invalid_type",
            path: ["fieldName"],
            message: "Expected string, received undefined",
          },
        ],
      };

  return z.object({
    success: z.boolean().openapi({
      example: false,
    }),
    error: z
      .object({
        issues: z.array(
          z.object({
            code: z.string(),
            path: z.array(z.union([z.string(), z.number()])),
            message: z.string().optional(),
          }),
        ),
        name: z.string(),
      })
      .openapi({
        example,
      }),
  });
}

export const IdParamsSchema = z.object({
  id: z.coerce.number().openapi({
    param: {
      name: "id",
      in: "path",
      required: true,
    },
    required: ["id"],
    example: 42,
  }),
});
