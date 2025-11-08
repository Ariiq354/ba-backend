import z from "zod";

export const createAtharDto = z.object({
  nilai: z.number().openapi({ example: 10000 }),
  tanggal: z.iso.date().openapi({ example: "2025-01-08" }),
});
