import { OButton, OCard, OText, OView, ScreenLayout } from '@/base';
import { useCSSVar, useIsDark, useTheme } from '@/base/hooks';
import { useLocalizedFonts } from '@/i18n/useLocalizedFonts';
import { useAppLocale } from '@/providers';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { ScrollView } from 'react-native';

export default function ThemeScreen() {
  const { t } = useTranslation();
  const { theme, setTheme } = useTheme();
  const { language, setLanguage } = useAppLocale();
  const f = useLocalizedFonts();
  const isDark = useIsDark();
  const textColor = useCSSVar('--color-text');
  const primaryColor = useCSSVar('--color-primary-600');
  const successColor = useCSSVar('--color-success-600');
  const warningColor = useCSSVar('--color-warning-600');
  const dangerColor = useCSSVar('--color-danger-600');
  const backgroundColor = useCSSVar('--color-background');
  const surfaceColor = useCSSVar('--color-surface');

  return (
    <ScreenLayout>
      <ScrollView showsVerticalScrollIndicator={false}>
        <OView className="py-6">
          <OText className="text-3xl font-bold mb-6" style={{ color: textColor, fontFamily: f.bold }}>
            {t('themeScreen.title')}
          </OText>

          <OCard variant="elevated" className="mb-6">
            <OText className="text-xl font-semibold mb-3" style={{ fontFamily: f.semibold }}>
              {t('themeScreen.language')}
            </OText>
            <OView className="flex-row gap-2">
              <OView className="flex-1">
                <OButton
                  variant={language === 'en' ? 'primary' : 'secondary'}
                  onPress={() => {
                    void setLanguage('en');
                  }}>
                  {t('themeScreen.languageEnglish')}
                </OButton>
              </OView>
              <OView className="flex-1">
                <OButton
                  variant={language === 'ar' ? 'primary' : 'secondary'}
                  onPress={() => {
                    void setLanguage('ar');
                  }}>
                  {t('themeScreen.languageArabic')}
                </OButton>
              </OView>
            </OView>
          </OCard>

          <OCard variant="elevated" className="mb-6">
            <OText className="text-xl font-semibold mb-3" style={{ fontFamily: f.semibold }}>
              {t('themeScreen.currentTheme')}
            </OText>
            <OText className="text-base mb-2" style={{ color: textColor, fontFamily: f.body }}>
              {t('themeScreen.themeLabel')}{' '}
              <OText className="font-bold" style={{ fontFamily: f.bold }}>
                {theme}
              </OText>
            </OText>
            <OText className="text-base mb-4" style={{ color: textColor, fontFamily: f.body }}>
              {t('themeScreen.modeLabel')}{' '}
              <OText className="font-bold" style={{ fontFamily: f.bold }}>
                {isDark ? t('themeScreen.modeDark') : t('themeScreen.modeLight')}
              </OText>
            </OText>

            <OView className="flex-row gap-2">
              <OView className="flex-1">
                <OButton variant={theme === 'light' ? 'primary' : 'secondary'} onPress={() => setTheme('light')}>
                  {t('themeScreen.light')}
                </OButton>
              </OView>
              <OView className="flex-1">
                <OButton variant={theme === 'dark' ? 'primary' : 'secondary'} onPress={() => setTheme('dark')}>
                  {t('themeScreen.dark')}
                </OButton>
              </OView>
              <OView className="flex-1">
                <OButton variant={theme === 'system' ? 'primary' : 'secondary'} onPress={() => setTheme('system')}>
                  {t('themeScreen.system')}
                </OButton>
              </OView>
            </OView>
          </OCard>

          <OCard variant="bordered" className="mb-6">
            <OText className="text-xl font-semibold mb-4" style={{ fontFamily: f.semibold }}>
              {t('themeScreen.colorPalette')}
            </OText>

            <OView className="mb-3">
              <OText className="text-sm mb-2" style={{ fontFamily: f.body }}>
                {t('themeScreen.primaryColor')}
              </OText>
              <OView className="h-12 rounded-lg" style={{ backgroundColor: primaryColor }} />
            </OView>

            <OView className="mb-3">
              <OText className="text-sm mb-2" style={{ fontFamily: f.body }}>
                {t('themeScreen.successColor')}
              </OText>
              <OView className="h-12 rounded-lg" style={{ backgroundColor: successColor }} />
            </OView>

            <OView className="mb-3">
              <OText className="text-sm mb-2" style={{ fontFamily: f.body }}>
                {t('themeScreen.warningColor')}
              </OText>
              <OView className="h-12 rounded-lg" style={{ backgroundColor: warningColor }} />
            </OView>

            <OView className="mb-3">
              <OText className="text-sm mb-2" style={{ fontFamily: f.body }}>
                {t('themeScreen.dangerColor')}
              </OText>
              <OView className="h-12 rounded-lg" style={{ backgroundColor: dangerColor }} />
            </OView>

            <OView className="mb-3">
              <OText className="text-sm mb-2" style={{ fontFamily: f.body }}>
                {t('themeScreen.backgroundColor')}
              </OText>
              <OView className="h-12 rounded-lg border border-gray-300" style={{ backgroundColor }} />
            </OView>

            <OView>
              <OText className="text-sm mb-2" style={{ fontFamily: f.body }}>
                {t('themeScreen.surfaceColor')}
              </OText>
              <OView className="h-12 rounded-lg border border-gray-300" style={{ backgroundColor: surfaceColor }} />
            </OView>
          </OCard>

          <OCard variant="bordered" className="mb-6">
            <OText className="text-xl font-semibold mb-4" style={{ fontFamily: f.semibold }}>
              {t('themeScreen.buttonsInTheme')}
            </OText>
            <OView className="gap-2">
              <OButton variant="primary">{t('componentsScreen.primaryButton')}</OButton>
              <OButton variant="success">{t('componentsScreen.successButton')}</OButton>
              <OButton variant="warning">{t('componentsScreen.warningButton')}</OButton>
              <OButton variant="danger">{t('componentsScreen.dangerButton')}</OButton>
              <OButton variant="secondary">{t('componentsScreen.secondaryButton')}</OButton>
            </OView>
          </OCard>

          <OCard variant="bordered">
            <OText className="text-xl font-semibold mb-3" style={{ fontFamily: f.semibold }}>
              {t('themeScreen.usage')}
            </OText>
            <OText className="text-sm text-gray-600 mb-2" style={{ fontFamily: f.body }}>
              {t('themeScreen.usageBody')}{' '}
              <OText className="font-mono" style={{ fontFamily: f.body }}>
                useCSSVar
              </OText>
            </OText>
            <OView className="bg-gray-100 p-3 rounded">
              <OText className="font-mono text-xs" style={{ fontFamily: f.interRegular }}>
                {`const color = useCSSVar('--color-primary-600');`}
              </OText>
            </OView>
          </OCard>
        </OView>
      </ScrollView>
    </ScreenLayout>
  );
}
