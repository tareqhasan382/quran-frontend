import { useQuery } from "@tanstack/react-query";
import { SurahService } from "../services/surah.service";

export function useSurahs() {
  return useQuery({
    queryKey: ["surahs"],
    queryFn: SurahService.getSurahs,
    staleTime: 1000 * 60 * 60, // 1 hour
  });
}
