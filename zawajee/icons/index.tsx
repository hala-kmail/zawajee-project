import { MaterialIcons } from '@expo/vector-icons';
import React from 'react';

type IconProps = {
  size?: number;
  color?: string;
};

export function IconEye({ size = 24, color }: IconProps) {
  return <MaterialIcons name="visibility" size={size} color={color} />;
}

export function IconEyeOff({ size = 24, color }: IconProps) {
  return <MaterialIcons name="visibility-off" size={size} color={color} />;
}

export function IconMail({ size = 24, color }: IconProps) {
  return <MaterialIcons name="mail-outline" size={size} color={color} />;
}

export function IconLock({ size = 24, color }: IconProps) {
  return <MaterialIcons name="lock-outline" size={size} color={color} />;
}

export function IconArrowBack({ size = 24, color }: IconProps) {
  return <MaterialIcons name="arrow-back" size={size} color={color} />;
}

export function IconArrowForward({ size = 24, color }: IconProps) {
  return <MaterialIcons name="arrow-forward" size={size} color={color} />;
}

export function IconMoon({ size = 24, color }: IconProps) {
  return <MaterialIcons name="brightness-2" size={size} color={color} />;
}

export function IconHeart({ size = 24, color }: IconProps) {
  return <MaterialIcons name="favorite" size={size} color={color} />;
}
