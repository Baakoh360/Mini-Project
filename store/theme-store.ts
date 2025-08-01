// store/theme-store.ts
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface ThemeColors {
    background: string;
    card: string;
    border: string;
    primary: string;
    secondary: string;
    shadow: string;
    text: {
        primary: string;
        secondary: string;
        muted: string;
    };
    button: {
        primary: string;
        secondary: string;
        danger: string;
    };
    mood: {
        great: string;
        good: string;
        okay: string;
        bad: string;
        awful: string;
    };
}

export const lightTheme: ThemeColors = {
    background: '#F5F5F7', // Light gray background
    card: '#FFFFFF', // White card background
    border: '#E1E1E1', // Light gray border
    primary: '#5B9AA0', // Soft teal - main brand color
    secondary: '#D8B4A0', // Soft peach - accent color
    shadow: 'rgba(0, 0, 0, 0.1)', // Shadow color
    text: {
        primary: '#333333', // Dark gray for primary text
        secondary: '#666666', // Medium gray for secondary text
        muted: '#999999', // Light gray for muted text
    },
    button: {
        primary: '#5B9AA0', // Same as primary
        secondary: '#D8B4A0', // Same as secondary
        danger: '#E76F51', // Soft red for warnings/danger
    },
    mood: {
        great: '#81B29A', // Soft green
        good: '#A7C5EB', // Soft blue
        okay: '#F9C74F', // Soft yellow
        bad: '#F4A261', // Soft orange
        awful: '#E76F51', // Soft red
    },
};

export const darkTheme: ThemeColors = {
    background: '#1C1C1E', // Dark background
    card: '#2C2C2E', // Dark card background
    border: '#3A3A3C', // Dark border
    primary: '#5B9AA0', // Keep the same teal for brand consistency
    secondary: '#D8B4A0', // Keep the same peach for accent
    shadow: 'rgba(0, 0, 0, 0.3)', // Darker shadow
    text: {
        primary: '#FFFFFF', // White for primary text
        secondary: '#AEAEB2', // Light gray for secondary text
        muted: '#8E8E93', // Medium gray for muted text
    },
    button: {
        primary: '#5B9AA0', // Same as primary
        secondary: '#D8B4A0', // Same as secondary
        danger: '#FF6B6B', // Brighter red for dark theme
    },
    mood: {
        great: '#81B29A', // Keep mood colors consistent for brand recognition
        good: '#A7C5EB',
        okay: '#F9C74F',
        bad: '#F4A261',
        awful: '#FF6B6B', // Slightly brighter red for visibility in dark mode
    },
};

interface ThemeStore {
    isDarkMode: boolean;
    colors: ThemeColors;
    toggleDarkMode: () => void;
    setDarkMode: (enabled: boolean) => void;
}

export const useThemeStore = create<ThemeStore>()(
    persist(
        (set, get) => ({
            isDarkMode: false,
            colors: lightTheme,
            toggleDarkMode: () => {
                const newIsDarkMode = !get().isDarkMode;
                set({
                    isDarkMode: newIsDarkMode,
                    colors: newIsDarkMode ? darkTheme : lightTheme,
                });
            },
            setDarkMode: (enabled: boolean) => {
                set({
                    isDarkMode: enabled,
                    colors: enabled ? darkTheme : lightTheme,
                });
            },
        }),
        {
            name: 'theme-storage',
            storage: createJSONStorage(() => AsyncStorage),
            onRehydrateStorage: () => (state) => {
                if (state) {
                    // Ensure colors are set correctly after rehydration
                    state.colors = state.isDarkMode ? darkTheme : lightTheme;
                }
            },
        }
    )
);