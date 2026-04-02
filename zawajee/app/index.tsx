import { OIcon } from '@/base/components/ui/OIcon';
import { OText, OTextInput, OView, ScreenLayout } from '@/base';
import { useCSSVar } from '@/base/hooks';
import { fontFamily } from '@/base/theme/fonts';
import { useLocalizedFonts } from '@/i18n/useLocalizedFonts';
import {
  IconArrowBack,
  IconArrowForward,
  IconHeart,
  IconLock,
  IconMail,
  IconMoon,
} from '@/icons';
import { useAppLocale, useTheme } from '@/providers';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useMemo, useState } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { KeyboardAvoidingView, Platform, Pressable, TouchableOpacity } from 'react-native';
import { useTranslation } from 'react-i18next';

function rgbFromThemeTriplet(value: string) {
  return `rgb(${value.replace(/\s+/g, ',')})`;
}

export default function LoginScreen() {
  const { t } = useTranslation();
  const { language, setLanguage } = useAppLocale();
  const f = useLocalizedFonts();
  const methods = useForm({
    defaultValues: { email: '', password: '' },
  });
  const { setTheme, isDark, themeVarsValues } = useTheme();
  const [rememberMe, setRememberMe] = useState(false);

  const textColor = useCSSVar('--color-text');
  const mutedColor = useCSSVar('--color-text-muted');
  const surfaceColor = useCSSVar('--color-surface');
  const whiteColor = useCSSVar('--color-white');

  const brandGradient = useMemo(() => {
    const start = themeVarsValues['--color-brand-start' as keyof typeof themeVarsValues];
    const end = themeVarsValues['--color-brand-end' as keyof typeof themeVarsValues];
    const gold = themeVarsValues['--color-brand-gold' as keyof typeof themeVarsValues];
    return {
      start: rgbFromThemeTriplet(String(start)),
      end: rgbFromThemeTriplet(String(end)),
      gold: rgbFromThemeTriplet(String(gold)),
    };
  }, [themeVarsValues]);

  const accentColor = brandGradient.start;
  const iconButtonShadow =
    Platform.OS === 'ios'
      ? {
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.08,
          shadowRadius: 6,
        }
      : { elevation: 3 };

  const onSubmit = () => {
    router.replace('/(tabs)');
  };

  const titleFont = fontFamily.cairo.bold;
  const inputFont = f.body;
  const labelFont = f.label;

  return (
    <ScreenLayout scrollable={true} className="flex-1">
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <FormProvider {...methods}>
          <OView className="flex-1 pb-6">
            <OView className="mb-6 flex-row items-center justify-between">
              <TouchableOpacity
                onPress={() => {
                  if (router.canGoBack()) {
                    router.back();
                  }
                }}
                className="h-12 w-12 items-center justify-center rounded-full"
                style={[{ backgroundColor: surfaceColor }, iconButtonShadow]}
                activeOpacity={0.85}>
                <OIcon icon={IconArrowBack} size="md" type="secondary" />
              </TouchableOpacity>
              <OView className="flex-row items-center gap-2">
                <TouchableOpacity
                  onPress={() => {
                    void setLanguage(language === 'ar' ? 'en' : 'ar');
                  }}
                  className="h-12 min-w-[52px] items-center justify-center rounded-full px-3"
                  style={[{ backgroundColor: surfaceColor }, iconButtonShadow]}
                  activeOpacity={0.85}>
                  <OText className="text-sm font-semibold" style={{ color: textColor, fontFamily: f.semibold }}>
                    {language === 'ar' ? 'EN' : 'عربي'}
                  </OText>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => {
                    setTheme(isDark ? 'light' : 'dark');
                  }}
                  className="h-12 w-12 items-center justify-center rounded-full"
                  style={[{ backgroundColor: surfaceColor }, iconButtonShadow]}
                  activeOpacity={0.85}>
                  <OIcon icon={IconMoon} size="md" type="muted" />
                </TouchableOpacity>
              </OView>
            </OView>

            <OView className="mb-8 items-center">
              <LinearGradient
                colors={[brandGradient.start, brandGradient.end]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={{
                  width: 72,
                  height: 72,
                  borderRadius: 18,
                  alignItems: 'center',
                  justifyContent: 'center',
                  ...iconButtonShadow,
                }}>
                <OIcon icon={IconHeart} size={36} color={whiteColor} />
              </LinearGradient>
              <OText className="mt-6 text-center text-3xl" style={{ color: textColor, fontFamily: titleFont }}>
                {t('login.welcomeBack')}
              </OText>
              <OText
                className="mt-2 text-center text-base"
                style={{ color: mutedColor, fontFamily: f.subtitle }}>
                {t('login.subtitle')}
              </OText>
            </OView>

            <OTextInput
              name="email"
              label={t('login.emailLabel')}
              labelLayout="stacked"
              leftIcon={IconMail}
              placeholder={t('login.emailPlaceholder')}
              keyboardType="email-address"
              autoCapitalize="none"
              autoComplete="email"
              textContentType="emailAddress"
              fontFamily={inputFont}
              labelFontFamily={labelFont}
              errorFontFamily={inputFont}
            />

            <OTextInput
              name="password"
              label={t('login.passwordLabel')}
              labelLayout="stacked"
              leftIcon={IconLock}
              placeholder={t('login.passwordPlaceholder')}
              secureTextEntry
              showPasswordToggle
              autoComplete="password"
              textContentType="password"
              fontFamily={inputFont}
              labelFontFamily={labelFont}
              errorFontFamily={inputFont}
            />

            <OView className="mb-6 flex-row items-center justify-between">
              <Pressable
                onPress={() => {
                  setRememberMe(!rememberMe);
                }}
                className="flex-row items-center gap-2">
                <OView
                  className="h-5 w-5 items-center justify-center rounded border border-gray-400"
                  style={{
                    backgroundColor: rememberMe ? accentColor : surfaceColor,
                    borderColor: rememberMe ? accentColor : undefined,
                  }}>
                  {rememberMe ? (
                    <MaterialCommunityIcons name="check" size={14} color={whiteColor} />
                  ) : null}
                </OView>
                <OText className="text-sm text-gray-700" style={{ fontFamily: f.bodyMedium }}>
                  {t('login.rememberMe')}
                </OText>
              </Pressable>
              <TouchableOpacity activeOpacity={0.7}>
                <OText className="text-sm" style={{ color: accentColor, fontFamily: f.semibold }}>
                  {t('login.forgotPassword')}
                </OText>
              </TouchableOpacity>
            </OView>

            <Pressable onPress={methods.handleSubmit(onSubmit)}>
              <LinearGradient
                colors={[brandGradient.start, brandGradient.end]}
                start={{ x: 0, y: 0.5 }}
                end={{ x: 1, y: 0.5 }}
                style={{
                  borderRadius: 9999,
                  paddingVertical: 16,
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 8,
                  ...iconButtonShadow,
                }}>
                <OText className="text-base" style={{ color: whiteColor, fontFamily: f.semibold }}>
                  {t('login.signIn')}
                </OText>
                <OView style={{ transform: [{ scaleX: f.isRTL ? -1 : 1 }] }}>
                  <OIcon icon={IconArrowForward} size="sm" color={whiteColor} />
                </OView>
              </LinearGradient>
            </Pressable>

            <OView className="my-8 flex-row items-center">
              <OView className="h-px flex-1 bg-gray-300" />
              <OText className="mx-3 text-xs" style={{ color: mutedColor, fontFamily: f.subtitle }}>
                {t('login.orContinueWith')}
              </OText>
              <OView className="h-px flex-1 bg-gray-300" />
            </OView>

            <OView className="flex-row justify-center gap-6">
              <TouchableOpacity
                className="h-14 w-14 items-center justify-center rounded-full"
                style={[{ backgroundColor: surfaceColor }, iconButtonShadow]}
                activeOpacity={0.85}>
                <MaterialCommunityIcons name="apple" size={26} color={textColor} />
              </TouchableOpacity>
              <TouchableOpacity
                className="h-14 w-14 items-center justify-center rounded-full"
                style={[{ backgroundColor: surfaceColor }, iconButtonShadow]}
                activeOpacity={0.85}>
                <MaterialCommunityIcons name="google" size={26} color={textColor} />
              </TouchableOpacity>
            </OView>

            <OView className="mt-10 flex-row flex-wrap items-center justify-center">
              <OText className="text-sm" style={{ color: mutedColor, fontFamily: f.subtitle }}>
                {t('login.noAccount')}{' '}
              </OText>
              <TouchableOpacity activeOpacity={0.7}>
                <OText className="text-sm" style={{ color: accentColor, fontFamily: f.bold }}>
                  {t('login.createAccount')}
                </OText>
              </TouchableOpacity>
            </OView>

            <LinearGradient
              colors={[brandGradient.start, brandGradient.end, brandGradient.gold]}
              start={{ x: 0, y: 0.5 }}
              end={{ x: 1, y: 0.5 }}
              style={{
                height: 4,
                marginTop: 28,
                marginHorizontal: -16,
                borderRadius: 2,
              }}
            />
          </OView>
        </FormProvider>
      </KeyboardAvoidingView>
    </ScreenLayout>
  );
}
