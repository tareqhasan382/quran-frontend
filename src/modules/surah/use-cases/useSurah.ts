import { useQuery } from "@tanstack/react-query";
import { SurahService } from "../services/surah.service";

export function useSurah(id: number) {
  return useQuery({
    queryKey: ["surah", id],
    queryFn: () => SurahService.getSurahById(id),
    staleTime: 1000 * 60 * 60 * 24, // 24 hours
    enabled: !!id,
  });
}
