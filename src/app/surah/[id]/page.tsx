"use client";

import { useSurah } from "@/modules/surah/use-cases/useSurah";
import { useAyahs } from "@/modules/ayah/use-cases/useAyahs";
import { useInView } from "react-intersection-observer";
import { useEffect, use } from "react";
import { Loader2 } from "lucide-react";

import { useSettings } from "@/modules/settings/components/SettingsProvider";

interface SurahPageProps {
  params: Promise<{ id: string }>;
}

export default function SurahPage({ params }: SurahPageProps) {
  const { id } = use(params);
  const surahId = parseInt(id);
  const { settings } = useSettings();

  const { data: surah, isLoading: surahLoading } = useSurah(surahId);
  const { 
    data: ayahsData, 
    fetchNextPage, 
    hasNextPage, 
    isFetchingNextPage,
    isLoading: ayahsLoading 
  } = useAyahs(surahId);

  const { ref, inView } = useInView();

  useEffect(() => {
    if (inView && hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  }, [inView, hasNextPage, isFetchingNextPage, fetchNextPage]);

  if (surahLoading || ayahsLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-4">
        <Loader2 className="w-8 h-8 text-primary-500 animate-spin" />
        <p className="text-slate-500">Loading surah details...</p>
      </div>
    );
  }

  if (!surah) return null;

  const displayName = settings.translationLanguage === "bn" ? surah.name_bn : surah.name_en;

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Surah Header */}
      <div className="bg-white rounded-2xl border border-slate-200 p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm">
        <div className="text-center md:text-left space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-50 text-primary-700 text-xs font-bold uppercase tracking-wider">
            Surah {surah._id}
          </div>
          <h1 className="text-4xl font-bold text-slate-900">{displayName}</h1>
          <p className="text-slate-500 font-medium">
            {ayahsData?.pages[0]?.results?.length || 0} Verses Loaded
          </p>
        </div>
        <div className="text-center md:text-right">
          <p className="arabic-text text-5xl text-primary-900 font-bold">{surah.name_ar}</p>
        </div>
      </div>

      <div className="space-y-4">
        {ayahsData?.pages.map((page) =>
          page.results.map((ayah) => (
            <div 
              key={ayah.number} 
              className="card p-8 space-y-6"
            >
              <div className="flex items-start justify-between gap-8">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-sm font-bold text-slate-500">
                  {ayah.number}
                </div>
                <p 
                  className="arabic-text text-right flex-1"
                  style={{ 
                    fontFamily: settings.arabicScript === "indopak" ? "var(--font-scheherazade)" : "var(--font-amiri)",
                    fontSize: `${settings.arabicFontSize}px`
                  }}
                >
                  {settings.arabicScript === "indopak" ? ayah.text_indopak : ayah.text_uthmani}
                </p>
              </div>
              <p 
                className="translation-text text-slate-600 border-l-4 border-primary-100 pl-6"
                style={{ fontSize: `${settings.translationFontSize}px` }}
              >
                {settings.translationLanguage === "bn" ? ayah.translation_bn : ayah.translation_en}
              </p>
            </div>
          ))
        )}
      </div>

      {/* Infinite Scroll Trigger */}
      <div ref={ref} className="py-8 flex justify-center">
        {isFetchingNextPage ? (
          <Loader2 className="w-6 h-6 text-primary-500 animate-spin" />
        ) : hasNextPage ? (
          <p className="text-sm text-slate-400 italic">Scroll for more ayahs...</p>
        ) : (
          <p className="text-sm text-slate-400 italic">End of Surah</p>
        )}
      </div>
    </div>
  );
}
