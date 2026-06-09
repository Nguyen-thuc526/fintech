// src/app/layouts/UserLayout.tsx

import { Outlet } from '@tanstack/react-router';
import { FolderTree, LayoutDashboard, Palette, Receipt, Settings as SettingsIcon, Target, Wallet } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { ROUTES } from '@/app/routes';
import { Navbar } from '@/components/layout/Navbar';
import { Sidebar } from '@/components/layout/Sidebar';

const NAV_ROUTES = [
   { to: ROUTES.dashboard, icon: LayoutDashboard, key: 'dashboard' },
   { to: ROUTES.transactions, icon: Receipt, key: 'transactions' },
   { to: ROUTES.categories, icon: FolderTree, key: 'categories' },
   { to: ROUTES.accounts, icon: Wallet, key: 'accounts' },
   { to: ROUTES.budgets, icon: Target, key: 'budgets' },
   { to: ROUTES.settings, icon: SettingsIcon, key: 'settings' },
   { to: ROUTES.showcase, icon: Palette, key: 'showcase' },
] as const;

export function UserLayout() {
   const { t } = useTranslation('nav');

   return (
      <div className='min-h-screen flex bg-canvas'>
         <Sidebar items={NAV_ROUTES} title={t('appName')} variant='user' />

         <div className='flex-1 flex flex-col overflow-hidden min-w-0'>
            <Navbar />
            <main className='flex-1 overflow-auto'>
               <Outlet />
            </main>
         </div>
      </div>
   );
}
