import { z } from "zod";
import { AyahSchema } from "../../ayah/schemas/ayah.schema";
import { SurahSchema } from "../../surah/schemas/surah.schema";

export const SearchResultSchema = z.object({
  surahs: z.array(SurahSchema).optional(),
  results: z.array(AyahSchema),
  nextCursor: z.number().nullable(),
});

export type SearchResult = z.infer<typeof SearchResultSchema>;
