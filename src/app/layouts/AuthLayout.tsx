// src/app/layouts/AuthLayout.tsx
import { Outlet } from '@tanstack/react-router';
import FinanceBackground from '@/components/FinanceBackground';

export function AuthLayout() {
   return (
      <div className='min-h-screen flex items-center justify-center bg-canvas p-4'>
         <FinanceBackground />
         <div className='w-full max-w-md relative z-10'>
            <Outlet />
         </div>
      </div>
   );
}
