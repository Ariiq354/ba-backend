import z from "zod";

export const oneAtharDto = z.object({
  id: z.number(),
  nilai: z.number(),
  tanggal: z.string(),
});

export const listAtharDto = z.array(oneAtharDto);
