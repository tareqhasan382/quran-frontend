"use client";

import Link from "next/link";
import { Search, Settings, BookOpen } from "lucide-react";
import { useState } from "react";
import { SettingsDialog } from "@/modules/settings/components/SettingsDialog";

export function Header() {
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur-md">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 font-bold text-xl text-primary-600">
            <BookOpen className="w-6 h-6" />
            <span>Al-Quran</span>
          </Link>
          
          <nav className="flex items-center gap-4">
            <Link href="/search" className="p-2 hover:bg-slate-100 rounded-full transition-colors" title="Search">
              <Search className="w-5 h-5" />
            </Link>
            <button 
              onClick={() => setIsSettingsOpen(true)}
              className="p-2 hover:bg-slate-100 rounded-full transition-colors" 
              title="Settings"
            >
              <Settings className="w-5 h-5" />
            </button>
          </nav>
        </div>
      </header>

      <SettingsDialog isOpen={isSettingsOpen} onClose={() => setIsSettingsOpen(false)} />
    </>
  );
}
