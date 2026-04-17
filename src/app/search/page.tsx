"use client";

import { useState, useEffect } from "react";
import { useSearch } from "@/modules/search/use-cases/useSearch";
import { Search, Loader2, BookOpen } from "lucide-react";
import Link from "next/link";
import { useInView } from "react-intersection-observer";
import { useSettings } from "@/modules/settings/components/SettingsProvider";
import { SurahCard } from "@/modules/surah/components/SurahCard";

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const { settings } = useSettings();

  const { ref, inView } = useInView();

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(query);
    }, 300);
    return () => clearTimeout(timer);
  }, [query]);

  const { 
    data, 
    isLoading, 
    error,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage
  } = useSearch(debouncedQuery);

  useEffect(() => {
    if (inView && hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  }, [inView, hasNextPage, isFetchingNextPage, fetchNextPage]);

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="bg-white rounded-2xl border border-slate-200 p-8 space-y-6 shadow-sm">
        <h1 className="text-3xl font-bold text-slate-900">Search</h1>
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search by surah name or translation text (e.g., 'Ya-Sin', 'Merciful')..."
            className="w-full pl-12 pr-6 py-4 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 bg-slate-50 transition-all text-lg"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      </div>

      <div className="space-y-4">
        {/* Matched Surahs Section */}
        {data?.pages[0]?.surahs && data.pages[0].surahs.length > 0 && (
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-slate-800 px-2">Matched Surahs</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {data.pages[0].surahs.map((surah) => (
                <SurahCard key={surah._id} surah={surah} />
              ))}
            </div>
          </div>
        )}

        {isLoading && (
          <div className="flex flex-col items-center justify-center py-20 gap-4">
            <Loader2 className="w-8 h-8 text-primary-500 animate-spin" />
            <p className="text-slate-500 font-medium">Searching the Quran...</p>
          </div>
        )}

        {error && (
          <div className="text-center py-10 bg-red-50 text-red-600 rounded-xl border border-red-100">
            <p className="font-bold">An error occurred while searching.</p>
          </div>
        )}

        {data?.pages.map((page) =>
          page.results.map((ayah) => (
            <div key={`${ayah.surah_id}-${ayah.number}`} className="card p-8 space-y-6">
              <div className="flex items-center justify-between">
                <Link 
                  href={`/surah/${ayah.surah_id}`}
                  className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 text-slate-600 hover:bg-primary-50 hover:text-primary-700 transition-colors text-xs font-bold uppercase tracking-wider"
                >
                  <BookOpen className="w-3 h-3" />
                  Surah {ayah.surah_id}:{ayah.number}
                </Link>
              </div>
              <p 
                className="arabic-text text-right text-3xl"
                style={{ 
                  fontFamily: settings.arabicScript === "indopak" ? "var(--font-scheherazade)" : "var(--font-amiri)",
                  fontSize: `${settings.arabicFontSize}px`
                }}
              >
                {settings.arabicScript === "indopak" ? ayah.text_indopak : ayah.text_uthmani}
              </p>
              <p 
                className="translation-text text-slate-600 border-l-4 border-primary-100 pl-6"
                style={{ fontSize: `${settings.translationFontSize}px` }}
              >
                {settings.translationLanguage === "bn" ? ayah.translation_bn : ayah.translation_en}
              </p>
            </div>
          ))
        )}

        {data?.pages?.[0]?.results?.length === 0 && debouncedQuery && !isLoading && (
          <div className="text-center py-20 bg-white rounded-xl border border-dashed">
            <p className="text-slate-500">No results found for "{debouncedQuery}"</p>
          </div>
        )}

        {/* Infinite Scroll Trigger */}
        <div ref={ref} className="py-8 flex justify-center">
          {isFetchingNextPage ? (
            <Loader2 className="w-6 h-6 text-primary-500 animate-spin" />
          ) : hasNextPage ? (
            <p className="text-sm text-slate-400 italic">Scroll for more results...</p>
          ) : data && data.pages?.[0]?.results?.length > 0 ? (
            <p className="text-sm text-slate-400 italic">End of results</p>
          ) : null}
        </div>
      </div>
    </div>
  );
}
