import {
  OBadge,
  OButton,
  OCard,
  OEmptyState,
  OErrorState,
  OLoadingSpinner,
  OSkeleton,
  OText,
  OView,
  ScreenLayout,
} from '@/base';
import { useCSSVar } from '@/base/hooks';
import { useLocalizedFonts } from '@/i18n/useLocalizedFonts';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { ScrollView } from 'react-native';

export default function ComponentsScreen() {
  const { t } = useTranslation();
  const f = useLocalizedFonts();
  const textColor = useCSSVar('--color-text');

  return (
    <ScreenLayout>
      <ScrollView showsVerticalScrollIndicator={false}>
        <OView className="py-6">
          <OText className="text-3xl font-bold mb-6" style={{ color: textColor, fontFamily: f.bold }}>
            {t('componentsScreen.title')}
          </OText>

          <OCard variant="bordered" className="mb-6">
            <OText className="text-xl font-semibold mb-4" style={{ fontFamily: f.semibold }}>
              {t('componentsScreen.buttons')}
            </OText>
            <OView className="gap-2">
              <OButton variant="primary">{t('componentsScreen.primaryButton')}</OButton>
              <OButton variant="success">{t('componentsScreen.successButton')}</OButton>
              <OButton variant="warning">{t('componentsScreen.warningButton')}</OButton>
              <OButton variant="danger">{t('componentsScreen.dangerButton')}</OButton>
              <OButton variant="secondary">{t('componentsScreen.secondaryButton')}</OButton>
              <OButton variant="primary" loading>
                {t('componentsScreen.loading')}
              </OButton>
              <OButton variant="primary" disabled>
                {t('componentsScreen.disabled')}
              </OButton>
            </OView>
          </OCard>

          <OCard variant="bordered" className="mb-6">
            <OText className="text-xl font-semibold mb-4" style={{ fontFamily: f.semibold }}>
              {t('componentsScreen.buttonSizes')}
            </OText>
            <OView className="gap-2">
              <OButton variant="primary" size="sm">
                {t('componentsScreen.smallButton')}
              </OButton>
              <OButton variant="primary" size="md">
                {t('componentsScreen.mediumButton')}
              </OButton>
              <OButton variant="primary" size="lg">
                {t('componentsScreen.largeButton')}
              </OButton>
            </OView>
          </OCard>

          <OCard variant="bordered" className="mb-6">
            <OText className="text-xl font-semibold mb-4" style={{ fontFamily: f.semibold }}>
              {t('componentsScreen.badges')}
            </OText>
            <OView className="flex-row flex-wrap gap-2">
              <OBadge variant="primary">{t('componentsScreen.primary')}</OBadge>
              <OBadge variant="success">{t('componentsScreen.success')}</OBadge>
              <OBadge variant="warning">{t('componentsScreen.warning')}</OBadge>
              <OBadge variant="danger">{t('componentsScreen.danger')}</OBadge>
              <OBadge variant="secondary">{t('componentsScreen.secondary')}</OBadge>
            </OView>
          </OCard>

          <OCard variant="bordered" className="mb-6">
            <OText className="text-xl font-semibold mb-4" style={{ fontFamily: f.semibold }}>
              {t('componentsScreen.cards')}
            </OText>
            <OCard variant="elevated" className="mb-3">
              <OText className="font-semibold" style={{ fontFamily: f.semibold }}>
                {t('componentsScreen.elevatedCard')}
              </OText>
              <OText className="text-sm text-gray-600" style={{ fontFamily: f.body }}>
                {t('componentsScreen.elevatedCardBody')}
              </OText>
            </OCard>
            <OCard variant="bordered" className="mb-3">
              <OText className="font-semibold" style={{ fontFamily: f.semibold }}>
                {t('componentsScreen.borderedCard')}
              </OText>
              <OText className="text-sm text-gray-600" style={{ fontFamily: f.body }}>
                {t('componentsScreen.borderedCardBody')}
              </OText>
            </OCard>
            <OCard variant="flat">
              <OText className="font-semibold" style={{ fontFamily: f.semibold }}>
                {t('componentsScreen.flatCard')}
              </OText>
              <OText className="text-sm text-gray-600" style={{ fontFamily: f.body }}>
                {t('componentsScreen.flatCardBody')}
              </OText>
            </OCard>
          </OCard>

          <OCard variant="bordered" className="mb-6">
            <OText className="text-xl font-semibold mb-4" style={{ fontFamily: f.semibold }}>
              {t('componentsScreen.loadingStates')}
            </OText>
            <OView className="mb-4">
              <OText className="text-sm mb-2" style={{ fontFamily: f.body }}>
                {t('componentsScreen.loadingSpinner')}
              </OText>
              <OLoadingSpinner />
            </OView>
            <OView>
              <OText className="text-sm mb-2" style={{ fontFamily: f.body }}>
                {t('componentsScreen.skeletons')}
              </OText>
              <OSkeleton height={20} className="mb-2" />
              <OSkeleton height={20} width="80%" className="mb-2" />
              <OSkeleton height={20} width="60%" />
            </OView>
          </OCard>

          <OCard variant="bordered" className="mb-6">
            <OText className="text-xl font-semibold mb-4" style={{ fontFamily: f.semibold }}>
              {t('componentsScreen.emptyState')}
            </OText>
            <OEmptyState
              title={t('componentsScreen.emptyTitle')}
              message={t('componentsScreen.emptyMessage')}
              actionLabel={t('componentsScreen.emptyAction')}
              onAction={() => console.log('Create pressed')}
            />
          </OCard>

          <OCard variant="bordered" className="mb-6">
            <OText className="text-xl font-semibold mb-4" style={{ fontFamily: f.semibold }}>
              {t('componentsScreen.errorState')}
            </OText>
            <OErrorState
              message={t('componentsScreen.errorMessage')}
              onRetry={() => console.log('Retry pressed')}
            />
          </OCard>
        </OView>
      </ScrollView>
    </ScreenLayout>
  );
}
