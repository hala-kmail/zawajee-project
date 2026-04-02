import { useCSSVar } from '@/base/hooks';
import { MaterialIcons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import React from 'react';
import { useTranslation } from 'react-i18next';

export default function TabLayout() {
  const { t } = useTranslation();
  const primaryColor = useCSSVar('--color-primary-600');
  const textMutedColor = useCSSVar('--color-text-muted');

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: primaryColor,
        tabBarInactiveTintColor: textMutedColor,
        headerShown: false,
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: t('tabs.home'),
          tabBarIcon: ({ color }: { color: string }) => <TabBarIcon name="home" color={color} />,
        }}
      />
      <Tabs.Screen
        name="components"
        options={{
          title: t('tabs.components'),
          tabBarIcon: ({ color }: { color: string }) => <TabBarIcon name="apps" color={color} />,
        }}
      />
      <Tabs.Screen
        name="theme"
        options={{
          title: t('tabs.theme'),
          tabBarIcon: ({ color }: { color: string }) => <TabBarIcon name="palette" color={color} />,
        }}
      />
    </Tabs>
  );
}

function TabBarIcon({ name, color }: { name: string; color: string }) {
  return <MaterialIcons name={name as any} size={24} color={color} />;
}
