"use client";

import { useSettings } from "./SettingsProvider";
import { X } from "lucide-react";

interface SettingsDialogProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SettingsDialog({ isOpen, onClose }: SettingsDialogProps) {
  const { settings, updateSettings } = useSettings();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <div className="relative bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <h2 className="text-xl font-bold text-slate-900">Settings</h2>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
            <X className="w-5 h-5 text-slate-500" />
          </button>
        </div>

        <div className="p-6 space-y-8 max-h-[70vh] overflow-y-auto">
          {/* Arabic Script */}
          <div className="space-y-3">
            <label className="text-sm font-bold text-slate-700 uppercase tracking-wider">Arabic Script</label>
            <div className="grid grid-cols-2 gap-2">
              {[
                { id: "uthmani", label: "Uthmani" },
                { id: "indopak", label: "Indo-Pak" },
              ].map((script) => (
                <button
                  key={script.id}
                  onClick={() => updateSettings({ arabicScript: script.id as any })}
                  className={`px-4 py-2 rounded-lg text-sm font-medium border transition-all ${
                    settings.arabicScript === script.id
                      ? "bg-primary-600 text-white border-primary-600"
                      : "bg-white text-slate-600 border-slate-200 hover:border-primary-500"
                  }`}
                >
                  {script.label}
                </button>
              ))}
            </div>
          </div>

          {/* Translation Language */}
          <div className="space-y-3">
            <label className="text-sm font-bold text-slate-700 uppercase tracking-wider">Translation</label>
            <div className="grid grid-cols-2 gap-2">
              {[
                { id: "en", label: "English" },
                { id: "bn", label: "বাংলা" },
              ].map((lang) => (
                <button
                  key={lang.id}
                  onClick={() => updateSettings({ translationLanguage: lang.id as any })}
                  className={`px-4 py-2 rounded-lg text-sm font-medium border transition-all ${
                    settings.translationLanguage === lang.id
                      ? "bg-primary-600 text-white border-primary-600"
                      : "bg-white text-slate-600 border-slate-200 hover:border-primary-500"
                  }`}
                >
                  {lang.label}
                </button>
              ))}
            </div>
          </div>

          {/* Arabic Font Size */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <label className="text-sm font-bold text-slate-700 uppercase tracking-wider">Arabic Size</label>
              <span className="text-sm font-bold text-primary-600">{settings.arabicFontSize}px</span>
            </div>
            <input
              type="range"
              min="20"
              max="64"
              value={settings.arabicFontSize}
              onChange={(e) => updateSettings({ arabicFontSize: parseInt(e.target.value) })}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-primary-600"
            />
          </div>

          {/* Translation Font Size */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <label className="text-sm font-bold text-slate-700 uppercase tracking-wider">Translation Size</label>
              <span className="text-sm font-bold text-primary-600">{settings.translationFontSize}px</span>
            </div>
            <input
              type="range"
              min="14"
              max="32"
              value={settings.translationFontSize}
              onChange={(e) => updateSettings({ translationFontSize: parseInt(e.target.value) })}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-primary-600"
            />
          </div>
        </div>

        <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2 bg-primary-600 text-white rounded-lg font-bold hover:bg-primary-700 transition-colors"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
