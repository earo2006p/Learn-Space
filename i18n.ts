export type Language = 'ar' | 'en' | 'fr' | 'ur' | 'tr' | 'ar-eg';

export interface LanguageOption {
  code: Language;
  name: string;
  nativeName: string;
  flag: string;
  dir: 'rtl' | 'ltr';
  color: string;
  emoji: string;
}

export const SUPPORTED_LANGUAGES: LanguageOption[] = [
  {
    code: 'ar',
    name: 'Arabic',
    nativeName: 'العربية',
    flag: '🇸🇦',
    dir: 'rtl',
    color: '#EC4899',
    emoji: '🌙',
  },
  {
    code: 'ar-eg',
    name: 'Arabic (Egypt)',
    nativeName: 'العربية - مصر',
    flag: '🇪🇬',
    dir: 'rtl',
    color: '#F97316',
    emoji: '🏺',
  },
  {
    code: 'en',
    name: 'English',
    nativeName: 'English',
    flag: '🇬🇧',
    dir: 'ltr',
    color: '#06B6D4',
    emoji: '🔤',
  },
  {
    code: 'fr',
    name: 'French',
    nativeName: 'Français',
    flag: '🇫🇷',
    dir: 'ltr',
    color: '#A855F7',
    emoji: '🗼',
  },
  {
    code: 'ur',
    name: 'Urdu',
    nativeName: 'اردو',
    flag: '🇵🇰',
    dir: 'rtl',
    color: '#10B981',
    emoji: '🌿',
  },
  {
    code: 'tr',
    name: 'Turkish',
    nativeName: 'Türkçe',
    flag: '🇹🇷',
    dir: 'ltr',
    color: '#F59E0B',
    emoji: '🌙',
  },
];

export const LANGUAGE_STORAGE_KEY = 'learnspace_language';

export function getLanguageOption(code: Language): LanguageOption {
  return SUPPORTED_LANGUAGES.find((l) => l.code === code) ?? SUPPORTED_LANGUAGES[0];
}
