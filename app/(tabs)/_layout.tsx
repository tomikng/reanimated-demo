import { Tabs } from 'expo-router';
import React from 'react';

import { HapticTab } from '@/components/haptic-tab';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Text } from 'react-native';

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme ?? 'light'].tint,
        headerShown: true,
        tabBarButton: HapticTab,
        tabBarStyle: {
          height: 60,
          paddingBottom: 8,
        },
      }}>
      <Tabs.Screen
        name="layout-transition"
        options={{
          title: 'Layout',
          headerTitle: 'Layout Transition',
          tabBarIcon: ({ color }) => <Text style={{ fontSize: 24 }}>📐</Text>,
        }}
      />
      <Tabs.Screen
        name="shared-values"
        options={{
          title: 'Shared',
          headerTitle: 'Shared Values',
          tabBarIcon: ({ color }) => <Text style={{ fontSize: 24 }}>🔗</Text>,
        }}
      />
      <Tabs.Screen
        name="css-animations"
        options={{
          title: 'CSS Anim',
          headerTitle: 'CSS Animations',
          tabBarIcon: ({ color }) => <Text style={{ fontSize: 24 }}>🎨</Text>,
        }}
      />
      <Tabs.Screen
        name="css-transition"
        options={{
          title: 'CSS Trans',
          headerTitle: 'CSS Transition',
          tabBarIcon: ({ color }) => <Text style={{ fontSize: 24 }}>✨</Text>,
        }}
      />
    </Tabs>
  );
}
