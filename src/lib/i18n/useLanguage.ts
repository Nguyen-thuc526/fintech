import { useTranslation } from 'react-i18next';
import usFlag from '@/assets/img/united-states.png';
import vietnamFlag from '@/assets/img/vietnam.png';

export const LANGUAGES = [
   { code: 'en', label: 'English', flag: usFlag },
   { code: 'vi', label: 'Tiếng Việt', flag: vietnamFlag },
] as const;

export type LanguageCode = (typeof LANGUAGES)[number]['code'];

export function useLanguage() {
   const { i18n } = useTranslation();

   const currentLanguage = (i18n.resolvedLanguage ?? 'en') as LanguageCode;

   const setLanguage = (code: LanguageCode) => {
      i18n.changeLanguage(code);
   };

   return { currentLanguage, setLanguage, languages: LANGUAGES };
}
