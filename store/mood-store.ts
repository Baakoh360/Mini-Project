import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { persist, createJSONStorage } from 'zustand/middleware';
import { MoodEntry } from '@/types';

interface MoodState {
  entries: MoodEntry[];
  isLoading: boolean;
  error: string | null;
  addEntry: (mood: MoodEntry['mood'], note?: string) => Promise<void>;
  getEntries: () => MoodEntry[];
  getRecentEntries: (count: number) => MoodEntry[];
  clearError: () => void;
  deleteEntry: (id: string) => void;
}

export const useMoodStore = create<MoodState>()(
  persist(
    (set, get) => ({
      entries: [],
      isLoading: false,
      error: null,

      addEntry: async (mood, note) => {
        try {
          set({ isLoading: true, error: null });

          const newEntry: MoodEntry = {
            id: `mood_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
            date: new Date().toISOString(),
            mood,
            note: note || undefined,
          };

          set((state) => ({
            entries: [newEntry, ...state.entries],
            isLoading: false,
          }));
        } catch (error) {
          set({
            error: error instanceof Error ? error.message : 'Failed to add mood entry',
            isLoading: false
          });
        }
      },

      getEntries: () => {
        const { entries } = get();
        return [...entries].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
      },

      getRecentEntries: (count) => {
        const { entries } = get();
        return [...entries]
          .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
          .slice(0, count);
      },

      clearError: () => {
        set({ error: null });
      },

      deleteEntry: (id) => {
        set((state) => ({
          entries: state.entries.filter(entry => entry.id !== id),
        }));
      },
    }),
    {
      name: 'innerease-mood-storage',
      storage: createJSONStorage(() => AsyncStorage),
      onRehydrateStorage: () => (state) => {
        if (state) {
          state.isLoading = false;
          state.error = null;
        }
      },
    }
  )
);