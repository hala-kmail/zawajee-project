import { OButton, OText, OView } from '@/base';
import { useLocalizedFonts } from '@/i18n/useLocalizedFonts';
import { Link, Stack } from 'expo-router';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { StyleSheet } from 'react-native';

export default function NotFoundScreen() {
  const { t } = useTranslation();
  const f = useLocalizedFonts();

  return (
    <>
      <Stack.Screen options={{ title: t('notFound.title') }} />
      <OView style={styles.container}>
        <OText className="text-2xl font-bold mb-4" style={{ fontFamily: f.bold }}>
          {t('notFound.message')}
        </OText>
        <Link href="/" asChild>
          <OButton variant="primary">{t('notFound.goHome')}</OButton>
        </Link>
      </OView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
});
