import { fetchWithValidation } from "@/shared/lib/fetcher";
import { SearchResultSchema, SearchResult } from "../schemas/search.schema";

export const SearchService = {
  async searchAyahs(query: string, cursor?: number, limit: number = 10): Promise<SearchResult> {
    const params = new URLSearchParams({
      q: query,
      limit: limit.toString(),
    });
    if (cursor) params.append("cursor", cursor.toString());
    
    return fetchWithValidation(`/ayahs/search?${params.toString()}`, SearchResultSchema, {
      cache: "no-store", // Search is dynamic
    });
  },
};
