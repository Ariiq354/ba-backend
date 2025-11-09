import z from "zod";

export const oneSahamDto = z.object({
  id: z.number(),
  nilai: z.number(),
  tanggal: z.string(),
});

export const listSahamDto = z.array(oneSahamDto);
