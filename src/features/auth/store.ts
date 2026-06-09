// src/features/auth/store.ts
import { create } from 'zustand';
import type { User } from './types';

type AuthStore = {
   // State
   user: User | null;
   token: string | null;
   isAuthenticated: boolean;
   isInitializing: boolean;

   // Actions
   setAuth: (user: User, token: string) => void;
   clearAuth: () => void;
   setInitializing: (value: boolean) => void;
};

export const useAuthStore = create<AuthStore>((set) => ({
   user: null,
   token: null,
   isAuthenticated: false,
   isInitializing: true, // true cho đến khi rehydrate xong

   setAuth: (user, token) =>
      set({
         user,
         token,
         isAuthenticated: true,
      }),

   clearAuth: () =>
      set({
         user: null,
         token: null,
         isAuthenticated: false,
      }),

   setInitializing: (value) => set({ isInitializing: value }),
}));
