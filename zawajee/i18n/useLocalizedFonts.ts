import { fontFamily } from '@/base/theme/fonts';
import { useTranslation } from 'react-i18next';

export function useLocalizedFonts() {
  const { i18n } = useTranslation();
  const isRTL = i18n.language.startsWith('ar');

  return {
    isRTL,
    cairoBold: fontFamily.cairo.bold,
    cairoRegular: fontFamily.cairo.regular,
    interRegular: fontFamily.inter.regular,
    interMedium: fontFamily.inter.medium,
    interSemibold: fontFamily.inter.semibold,
    interBold: fontFamily.inter.bold,
    subtitle: isRTL ? fontFamily.cairo.regular : fontFamily.inter.regular,
    body: isRTL ? fontFamily.cairo.regular : fontFamily.inter.regular,
    bodyMedium: isRTL ? fontFamily.cairo.bold : fontFamily.inter.medium,
    label: isRTL ? fontFamily.cairo.bold : fontFamily.inter.semibold,
    semibold: isRTL ? fontFamily.cairo.bold : fontFamily.inter.semibold,
    bold: isRTL ? fontFamily.cairo.bold : fontFamily.inter.bold,
  };
}
