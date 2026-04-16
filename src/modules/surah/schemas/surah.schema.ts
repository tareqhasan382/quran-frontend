import { z } from "zod";

import { AyahSchema } from "../../ayah/schemas/ayah.schema";

export const SurahSchema = z.object({
  _id: z.number(),
  name_ar: z.string(),
  name_en: z.string(),
  name_bn: z.string(),
});

export const SurahDetailSchema = SurahSchema;

export const SurahListSchema = z.array(SurahSchema);

export type Surah = z.infer<typeof SurahSchema>;
export type SurahDetail = z.infer<typeof SurahDetailSchema>;
