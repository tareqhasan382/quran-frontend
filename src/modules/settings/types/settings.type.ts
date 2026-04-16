export type ArabicScript = "uthmani" | "indopak";
export type TranslationLanguage = "en" | "bn";

export type Settings = {
  arabicFont: string;
  arabicFontSize: number;
  translationFontSize: number;
  arabicScript: ArabicScript;
  translationLanguage: TranslationLanguage;
};

export const DEFAULT_SETTINGS: Settings = {
  arabicFont: "Traditional Arabic",
  arabicFontSize: 24,
  translationFontSize: 16,
  arabicScript: "uthmani",
  translationLanguage: "en",
};
