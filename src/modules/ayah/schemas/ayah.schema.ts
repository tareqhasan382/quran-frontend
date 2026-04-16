import { z } from "zod";

export const AyahSchema = z.object({
  surah_id: z.number(),
  number: z.number(),
  text_uthmani: z.string(),
  text_indopak: z.string(),
  translation_en: z.string(),
  translation_bn: z.string(),
});

export const AyahPaginatedSchema = z.object({
  results: z.array(AyahSchema),
  nextCursor: z.number().nullable(),
});

export type Ayah = z.infer<typeof AyahSchema>;
export type AyahPaginated = z.infer<typeof AyahPaginatedSchema>;
