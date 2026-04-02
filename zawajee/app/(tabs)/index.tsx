import { OButton, OCard, OText, OView, ScreenLayout } from '@/base';
import { useCSSVar } from '@/base/hooks';
import { useLocalizedFonts } from '@/i18n/useLocalizedFonts';
import { router } from 'expo-router';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { ScrollView } from 'react-native';

export default function HomeScreen() {
  const { t } = useTranslation();
  const f = useLocalizedFonts();
  const primaryColor = useCSSVar('--color-primary-600');
  const textColor = useCSSVar('--color-text');

  return (
    <ScreenLayout>
      <ScrollView showsVerticalScrollIndicator={false}>
        <OView className="py-6">
          <OView className="mb-8">
            <OText
              className="text-4xl font-bold mb-4"
              style={{ color: primaryColor, fontFamily: f.bold }}>
              {t('home.welcome')}
            </OText>
            <OText className="text-lg mb-2" style={{ color: textColor, fontFamily: f.body }}>
              {t('home.subtitle')}
            </OText>
            <OText className="text-base" style={{ color: textColor, fontFamily: f.body }}>
              {t('home.description')}
            </OText>
          </OView>

          <OView className="mb-6">
            <OText className="text-2xl font-bold mb-4" style={{ color: textColor, fontFamily: f.bold }}>
              {t('home.whatsIncluded')}
            </OText>

            <OCard variant="elevated" className="mb-4">
              <OText className="text-lg font-semibold mb-2" style={{ fontFamily: f.semibold }}>
                {t('home.cardComponentsTitle')}
              </OText>
              <OText className="text-sm text-gray-600 mb-3" style={{ fontFamily: f.body }}>
                {t('home.cardComponentsBody')}
              </OText>
              <OButton variant="primary" size="sm" onPress={() => router.push('/components')}>
                {t('home.viewComponents')}
              </OButton>
            </OCard>

            <OCard variant="elevated" className="mb-4">
              <OText className="text-lg font-semibold mb-2" style={{ fontFamily: f.semibold }}>
                {t('home.cardHooksTitle')}
              </OText>
              <OText className="text-sm text-gray-600" style={{ fontFamily: f.body }}>
                {t('home.cardHooksBody')}
              </OText>
            </OCard>

            <OCard variant="elevated" className="mb-4">
              <OText className="text-lg font-semibold mb-2" style={{ fontFamily: f.semibold }}>
                {t('home.cardUtilsTitle')}
              </OText>
              <OText className="text-sm text-gray-600" style={{ fontFamily: f.body }}>
                {t('home.cardUtilsBody')}
              </OText>
            </OCard>

            <OCard variant="elevated" className="mb-4">
              <OText className="text-lg font-semibold mb-2" style={{ fontFamily: f.semibold }}>
                {t('home.cardThemeTitle')}
              </OText>
              <OText className="text-sm text-gray-600 mb-3" style={{ fontFamily: f.body }}>
                {t('home.cardThemeBody')}
              </OText>
              <OButton variant="secondary" size="sm" onPress={() => router.push('/theme')}>
                {t('home.tryTheme')}
              </OButton>
            </OCard>
          </OView>

          <OCard variant="bordered" className="mb-4">
            <OText className="text-xl font-bold mb-3" style={{ fontFamily: f.bold }}>
              {t('home.quickStart')}
            </OText>
            <OText className="text-sm text-gray-700 mb-2" style={{ fontFamily: f.body }}>
              {t('home.quickStart1')}
            </OText>
            <OText className="text-sm text-gray-700 mb-2" style={{ fontFamily: f.body }}>
              {t('home.quickStart2')}
            </OText>
            <OText className="text-sm text-gray-700 mb-2" style={{ fontFamily: f.body }}>
              {t('home.quickStart3')}
            </OText>
            <OText className="text-sm text-gray-700" style={{ fontFamily: f.body }}>
              {t('home.quickStart4')}
            </OText>
          </OCard>
        </OView>
      </ScrollView>
    </ScreenLayout>
  );
}
