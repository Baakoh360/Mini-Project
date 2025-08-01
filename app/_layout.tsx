import FontAwesome from "@expo/vector-icons/FontAwesome";
import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";
import { Platform } from "react-native";
import { StatusBar } from "expo-status-bar";
import { ErrorBoundary } from "./error-boundary";
import { useThemeStore } from "@/store/theme-store";

export const unstable_settings = {
  initialRouteName: "(tabs)",
};

// Prevent the splash screen from auto-hiding before asset loading is complete.
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded, error] = useFonts({
    ...FontAwesome.font,
  });

  useEffect(() => {
    if (error) {
      console.error(error);
      throw error;
    }
  }, [error]);

  useEffect(() => {
    if (loaded) {
      SplashScreen.hideAsync();
    }
  }, [loaded]);

  if (!loaded) {
    return null;
  }

  return (
    <ErrorBoundary>
      <RootLayoutNav />
    </ErrorBoundary>
  );
}

function RootLayoutNav() {
  const { colors, isDarkMode } = useThemeStore();

  return (
    <>
      <StatusBar style={isDarkMode ? "light" : "dark"} backgroundColor={colors.background} />
      <Stack
        screenOptions={({ route }) => ({
          headerStyle: {
            backgroundColor: colors.background,
          },
          headerTintColor: colors.text.primary,
          headerTitleStyle: {
            fontWeight: '600',
            color: colors.text.primary,
          },
          headerShadowVisible: false,
          contentStyle: {
            backgroundColor: colors.background,
          },
          // Hide headers for all tab routes
          headerShown: !route.name.includes('(tabs)'),
        })}
      >
        <Stack.Screen name="(auth)" options={{ headerShown: false }} />
        <Stack.Screen
          name="(tabs)"
          options={{
            headerShown: false,
            title: '' // Remove the "(tabs)" title
          }}
        />
        {/* Hide headers for all settings routes */}
        <Stack.Screen
          name="(settings)"
          options={{
            headerShown: false,
            title: ''
          }}
        />
        <Stack.Screen
          name="(settings)/about"
          options={{
            headerShown: false,
            title: ''
          }}
        />
        <Stack.Screen
          name="(settings)/help"
          options={{
            headerShown: false,
            title: ''
          }}
        />
        <Stack.Screen
          name="(settings)/privacy"
          options={{
            headerShown: false,
            title: ''
          }}
        />
        <Stack.Screen
          name="(settings)/terms"
          options={{
            headerShown: false,
            title: ''
          }}
        />
        <Stack.Screen
          name="therapist/[id]"
          options={{
            title: "Therapist Profile",
            presentation: "card",
          }}
        />
        <Stack.Screen
          name="chat/[id]"
          options={{
            title: "Chat",
            presentation: "card",
          }}
        />
        <Stack.Screen
          name="resource/[id]"
          options={{
            title: "Resource",
            presentation: "card",
          }}
        />
        <Stack.Screen
          name="journal/[id]"
          options={{
            title: "Journal Entry",
            presentation: "card",
          }}
        />
        <Stack.Screen
          name="journal/new"
          options={{
            title: "New Journal Entry",
            presentation: "modal",
          }}
        />
      </Stack>
    </>
  );
}