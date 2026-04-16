import { fetchWithValidation } from "@/shared/lib/fetcher";
import { AyahPaginatedSchema, AyahPaginated } from "../schemas/ayah.schema";

export const AyahService = {
  async getAyahsBySurah(surahId: number, cursor?: number, limit: number = 20): Promise<AyahPaginated> {
    const params = new URLSearchParams({
      limit: limit.toString(),
    });
    if (cursor) params.append("cursor", cursor.toString());
    
    return fetchWithValidation(`/ayahs/surah/${surahId}?${params.toString()}`, AyahPaginatedSchema, {
      next: { revalidate: 86400 }, // Cache for 24 hours
    });
  },
};
