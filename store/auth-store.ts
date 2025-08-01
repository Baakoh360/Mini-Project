import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { persist, createJSONStorage } from 'zustand/middleware';
import { User } from '@/types';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  anonymousLogin: (username: string) => Promise<void>;
  logout: () => Promise<void>;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,

      anonymousLogin: async (username: string) => {
        set({ isLoading: true, error: null });
        try {
          // In a real app, you would make an API call here
          // For now, we'll simulate a successful login
          const newUser: User = {
            id: `user_${Date.now()}`,
            username,
            joinDate: new Date().toISOString(),
          };
          
          // Simulate network delay
          await new Promise(resolve => setTimeout(resolve, 1000));
          
          set({ 
            user: newUser, 
            isAuthenticated: true, 
            isLoading: false 
          });
        } catch (error) {
          set({ 
            error: "Failed to login. Please try again.", 
            isLoading: false 
          });
        }
      },

      logout: async () => {
        set({ isLoading: true });
        try {
          // Simulate network delay
          await new Promise(resolve => setTimeout(resolve, 500));
          set({ 
            user: null, 
            isAuthenticated: false, 
            isLoading: false 
          });
        } catch (error) {
          set({ 
            error: "Failed to logout. Please try again.", 
            isLoading: false 
          });
        }
      },
    }),
    {
      name: 'innerease-auth-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);