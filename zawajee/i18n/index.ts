import * as Localization from 'expo-localization';
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import { ar } from './locales/ar';
import { en } from './locales/en';

export type AppLanguage = 'en' | 'ar';

export const SUPPORTED_LOCALES: AppLanguage[] = ['en', 'ar'];

export const LOCALE_STORAGE_KEY = 'app_locale';

function resolvedDeviceLanguage(): AppLanguage {
  const code = Localization.getLocales()[0]?.languageCode?.toLowerCase() ?? 'en';
  if (code.startsWith('ar')) {
    return 'ar';
  }
  return 'en';
}

const i18nInit = i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    ar: { translation: ar },
  },
  lng: 'en',
  fallbackLng: 'en',
  compatibilityJSON: 'v4',
  interpolation: { escapeValue: false },
});

export function getInitialLocaleFromDevice(): AppLanguage {
  return resolvedDeviceLanguage();
}

export { i18n, i18nInit };
