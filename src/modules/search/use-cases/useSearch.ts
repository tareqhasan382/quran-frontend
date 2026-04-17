import { useInfiniteQuery } from "@tanstack/react-query";
import { SearchService } from "../services/search.service";

export function useSearch(query: string) {
  return useInfiniteQuery({
    queryKey: ["search", query],
    queryFn: ({ pageParam }) => SearchService.searchAyahs(query, pageParam),
    initialPageParam: undefined as number | undefined,
    getNextPageParam: (lastPage) => lastPage.nextCursor ?? undefined,
    enabled: !!query && query.length >= 2,
    staleTime: 0, // Always fresh
  });
}
