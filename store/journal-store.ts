import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { persist, createJSONStorage } from 'zustand/middleware';
import { JournalEntry } from '@/types';

interface JournalState {
  entries: JournalEntry[];
  isLoading: boolean;
  error: string | null;
  addEntry: (title: string, content: string, tags?: string[]) => void;
  updateEntry: (id: string, updates: Partial<JournalEntry>) => void;
  deleteEntry: (id: string) => void;
  getEntries: () => JournalEntry[];
  getEntryById: (id: string) => JournalEntry | undefined;
}

export const useJournalStore = create<JournalState>()(
  persist(
    (set, get) => ({
      entries: [],
      isLoading: false,
      error: null,

      addEntry: (title, content, tags) => {
        const newEntry: JournalEntry = {
          id: `journal_${Date.now()}`,
          date: new Date().toISOString(),
          title,
          content,
          tags,
        };

        set((state) => ({
          entries: [newEntry, ...state.entries],
        }));
      },

      updateEntry: (id, updates) => {
        set((state) => ({
          entries: state.entries.map((entry) =>
            entry.id === id ? { ...entry, ...updates } : entry
          ),
        }));
      },

      deleteEntry: (id) => {
        set((state) => ({
          entries: state.entries.filter((entry) => entry.id !== id),
        }));
      },

      getEntries: () => {
        return get().entries;
      },

      getEntryById: (id) => {
        return get().entries.find((entry) => entry.id === id);
      },
    }),
    {
      name: 'innerease-journal-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);