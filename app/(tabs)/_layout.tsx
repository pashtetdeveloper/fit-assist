import { Tabs } from 'expo-router';
import React from 'react';

import { HapticTab } from '@/components/haptic-tab';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme ?? 'light'].tint,
        headerShown: false,
        tabBarButton: HapticTab,
      }}
    >
      <Tabs.Screen
        name='index'
        options={{
          title: 'Trainings',
          tabBarIcon: ({ color }) => (
            <IconSymbol size={28} name='dumbbell.fill' color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name='eating'
        options={{
          title: 'Eating',
          tabBarIcon: ({ color }) => (
            <IconSymbol size={28} name='fork.knife' color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name='sleeping'
        options={{
          title: 'Sleep',
          tabBarIcon: ({ color }) => (
            <IconSymbol size={28} name='moon.fill' color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name='recommendations'
        options={{
          title: 'Tips',
          tabBarIcon: ({ color }) => (
            <IconSymbol size={28} name='lightbulb.fill' color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
