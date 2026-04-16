import { fetchWithValidation } from "@/shared/lib/fetcher";
import { SurahListSchema, SurahDetailSchema, Surah, SurahDetail } from "../schemas/surah.schema";

export const SurahService = {
  async getSurahs(): Promise<Surah[]> {
    return fetchWithValidation("/surahs", SurahListSchema, {
      next: { revalidate: 3600 }, // SSG/ISR cache for 1 hour
    });
  },

  async getSurahById(id: number): Promise<SurahDetail> {
    return fetchWithValidation(`/surahs/${id}`, SurahDetailSchema, {
      next: { revalidate: 86400 }, // ISR cache for 24 hours
    });
  },
};
