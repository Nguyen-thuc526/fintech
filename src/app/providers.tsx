// src/app/providers.tsx

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import type { ReactNode } from 'react';

const queryClient = new QueryClient({
   defaultOptions: {
      queries: {
         staleTime: 1000 * 60,
         refetchOnWindowFocus: false,
      },
   },
});

/**
 * Gom mọi provider của app vào 1 component.
 * Lý do: main.tsx sạch, dễ thêm provider mới (Theme, Auth, Toast...)
 */
export function AppProviders({ children }: { children: ReactNode }) {
   return (
      <QueryClientProvider client={queryClient}>
         {/* Sau này thêm: ThemeProvider, AuthProvider, ToastProvider, ... */}
         {children}
      </QueryClientProvider>
   );
}
