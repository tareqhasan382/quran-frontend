import { z } from "zod";
import { AyahSchema } from "../../ayah/schemas/ayah.schema";

export const SearchResultSchema = z.object({
  results: z.array(AyahSchema),
  nextCursor: z.number().nullable(),
});

export type SearchResult = z.infer<typeof SearchResultSchema>;
