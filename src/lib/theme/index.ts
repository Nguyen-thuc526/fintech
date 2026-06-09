import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type Theme = 'light' | 'dark';

type ThemeStore = {
   theme: Theme;
   toggleTheme: () => void;
   setTheme: (theme: Theme) => void;
};

function applyTheme(theme: Theme) {
   document.documentElement.classList.toggle('dark', theme === 'dark');
}

function getInitialTheme(): Theme {
   if (typeof window === 'undefined') return 'light';
   return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export const useTheme = create<ThemeStore>()(
   persist(
      (set) => ({
         theme: getInitialTheme(),
         toggleTheme: () =>
            set((state) => {
               const next: Theme = state.theme === 'light' ? 'dark' : 'light';
               applyTheme(next);
               return { theme: next };
            }),
         setTheme: (theme) => {
            applyTheme(theme);
            set({ theme });
         },
      }),
      {
         name: 'app-theme',
         onRehydrateStorage: () => (state) => {
            if (state) applyTheme(state.theme);
         },
      },
   ),
);
