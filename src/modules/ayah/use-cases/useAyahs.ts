import { useInfiniteQuery } from "@tanstack/react-query";
import { AyahService } from "../services/ayah.service";

export function useAyahs(surahId: number) {
  return useInfiniteQuery({
    queryKey: ["ayahs", surahId],
    queryFn: ({ pageParam }) => AyahService.getAyahsBySurah(surahId, pageParam),
    initialPageParam: undefined as number | undefined,
    getNextPageParam: (lastPage) => lastPage.nextCursor ?? undefined,
    enabled: !!surahId,
    staleTime: 1000 * 60 * 60 * 24, // 24 hours
  });
}
