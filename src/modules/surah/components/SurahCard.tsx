"use client";

import Link from "next/link";
import { Surah } from "../schemas/surah.schema";
import { useSettings } from "@/modules/settings/components/SettingsProvider";

interface SurahCardProps {
  surah: Surah;
}

export function SurahCard({ surah }: SurahCardProps) {
  const { settings } = useSettings();
  const displayName = settings.translationLanguage === "bn" ? surah.name_bn : surah.name_en;

  return (
    <Link 
      href={`/surah/${surah._id}`}
      className="card p-4 flex items-center justify-between group"
    >
      <div className="flex items-center gap-4">
        <div className="w-10 h-10 rounded-lg bg-primary-50 text-primary-600 flex items-center justify-center font-bold group-hover:bg-primary-600 group-hover:text-white transition-colors">
          {surah._id}
        </div>
        <div>
          <h3 className="font-semibold text-slate-900">{displayName}</h3>
          <p className="text-xs text-slate-500 uppercase tracking-wider">Surah {surah._id}</p>
        </div>
      </div>
      <div className="text-right">
        <p className="arabic-text text-2xl !leading-none text-primary-700">{surah.name_ar}</p>
      </div>
    </Link>
  );
}
