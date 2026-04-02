import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { DevSettings, I18nManager, Platform } from 'react-native';

import {
  AppLanguage,
  SUPPORTED_LOCALES,
  LOCALE_STORAGE_KEY,
  getInitialLocaleFromDevice,
  i18n,
  i18nInit,
} from '@/i18n';

interface I18nContextValue {
  language: AppLanguage;
  setLanguage: (lng: AppLanguage) => Promise<void>;
  isRTL: boolean;
}

const I18nLocaleContext = createContext<I18nContextValue | undefined>(undefined);

function isAppLanguage(value: string | null | undefined): value is AppLanguage {
  return value === 'en' || value === 'ar';
}

function applyWebDirection(lng: AppLanguage) {
  if (Platform.OS !== 'web' || typeof document === 'undefined') {
    return;
  }
  document.documentElement.setAttribute('dir', lng === 'ar' ? 'rtl' : 'ltr');
  document.documentElement.setAttribute('lang', lng);
}

function applyNativeDirection(lng: AppLanguage): boolean {
  if (Platform.OS === 'web') {
    return false;
  }
  const needsRTL = lng === 'ar';
  I18nManager.allowRTL(true);
  if (I18nManager.isRTL !== needsRTL) {
    I18nManager.forceRTL(needsRTL);
    return true;
  }
  return false;
}

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<AppLanguage>('en');
  const [ready, setReady] = useState(false);

  const setLanguage = useCallback(async (lng: AppLanguage) => {
    try {
      await i18nInit;
      await AsyncStorage.setItem(LOCALE_STORAGE_KEY, lng);
      applyWebDirection(lng);
      const shouldReloadNative = applyNativeDirection(lng);
      if (shouldReloadNative) {
        DevSettings.reload();
        return;
      }
      await i18n.changeLanguage(lng);
      setLanguageState(lng);
    } catch (error) {
      console.error('Failed to set language:', error);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;

    const bootstrap = async () => {
      await i18nInit;
      if (cancelled) {
        return;
      }
      try {
        const saved = await AsyncStorage.getItem(LOCALE_STORAGE_KEY);
        const initial: AppLanguage = isAppLanguage(saved)
          ? saved
          : getInitialLocaleFromDevice();

        applyWebDirection(initial);
        const shouldReloadNative = applyNativeDirection(initial);
        if (shouldReloadNative) {
          await AsyncStorage.setItem(LOCALE_STORAGE_KEY, initial);
          DevSettings.reload();
          return;
        }
        await i18n.changeLanguage(initial);
        if (!cancelled) {
          setLanguageState(initial);
          setReady(true);
        }
      } catch (error) {
        console.error('Failed to load locale:', error);
        if (!cancelled) {
          setReady(true);
        }
      }
    };

    void bootstrap();
    return () => {
      cancelled = true;
    };
  }, []);

  const value = useMemo<I18nContextValue>(
    () => ({
      language,
      setLanguage,
      isRTL: language === 'ar',
    }),
    [language, setLanguage],
  );

  if (!ready) {
    return null;
  }

  return <I18nLocaleContext.Provider value={value}>{children}</I18nLocaleContext.Provider>;
}

export function useAppLocale() {
  const ctx = useContext(I18nLocaleContext);
  if (ctx === undefined) {
    throw new Error('useAppLocale must be used within I18nProvider');
  }
  return ctx;
}

export function isSupportedLocale(value: string): value is AppLanguage {
  return SUPPORTED_LOCALES.includes(value as AppLanguage);
}
