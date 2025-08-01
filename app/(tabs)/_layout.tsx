import React from 'react';
import { Tabs } from 'expo-router';
import { Platform } from 'react-native';
import { useThemeStore } from '@/store/theme-store';
import { Home, MessageCircle, BookOpen, FileText, Settings } from 'lucide-react-native';

export default function TabLayout() {
  const { colors, isDarkMode } = useThemeStore();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.text.muted,
        tabBarStyle: {
          backgroundColor: colors.card,
          borderTopColor: colors.border,
          height: Platform.OS === 'ios' ? 88 : 60,
          paddingBottom: Platform.OS === 'ios' ? 28 : 8,
          paddingTop: 8,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '500',
        },
        headerStyle: {
          backgroundColor: colors.background,
        },
        headerTintColor: colors.text.primary,
        headerTitleStyle: {
          fontWeight: '600',
          color: colors.text.primary,
        },
        headerShadowVisible: false,
        headerShown: false, // Hide headers for all tabs by default
        headerTitle: '', // Add this to remove any default title
        sceneStyle: {
          backgroundColor: colors.background,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          headerShown: false, // Explicitly hide header for this screen
          headerTitle: '', // Remove any title text
          tabBarIcon: ({ color, size }) => (
            <Home size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="therapists"
        options={{
          title: 'Therapists',
          headerShown: false, // Explicitly hide header for this screen
          headerTitle: '', // Remove any title text
          tabBarIcon: ({ color, size }) => (
            <MessageCircle size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="resources"
        options={{
          title: 'Resources',
          headerShown: false, // Explicitly hide header for this screen
          headerTitle: '', // Remove any title text
          tabBarIcon: ({ color, size }) => (
            <BookOpen size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="journal"
        options={{
          title: 'Journal',
          headerShown: false, // Explicitly hide header for this screen
          headerTitle: '', // Remove any title text
          tabBarIcon: ({ color, size }) => (
            <FileText size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: 'Settings',
          headerShown: false, // Explicitly hide header for this screen
          headerTitle: '', // Remove any title text
          tabBarIcon: ({ color, size }) => (
            <Settings size={size} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}