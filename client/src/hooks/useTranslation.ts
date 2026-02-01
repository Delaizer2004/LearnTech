import { useAuthStore } from '../store/useAuthStore';
import { translations, type TranslationKey } from '../i18n/translations';

export const useTranslation = () => {
  const language = useAuthStore((state) => state.language);

  const t = (key: TranslationKey) => {
    return translations[language][key] || key;
  };

  return { t, language };
};