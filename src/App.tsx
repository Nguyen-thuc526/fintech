// src/app/App.tsx
import { RouterProvider } from '@tanstack/react-router';
import { LoadingScreen } from '@/components/feedback/LoadingScreen';
import { useAuth, useAuthInit } from '@/features/auth/hooks';
import { router } from './app/router';

export function App() {
   useAuthInit();
   const { isInitializing } = useAuth();

   // Đợi rehydrate xong mới render router
   // Tránh flash redirect (router render trước khi auth init xong → bắt login → user thấy chớp)
   if (isInitializing) {
      return <LoadingScreen />;
   }

   return <RouterProvider router={router} />;
}
