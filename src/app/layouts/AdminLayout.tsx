// src/app/layouts/AdminLayout.tsx

import { Outlet } from '@tanstack/react-router';
import { LayoutDashboard, Receipt, Settings as SettingsIcon, Shield, Users } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { ROUTES } from '@/app/routes';
import { Navbar } from '@/components/layout/Navbar';
import { Sidebar } from '@/components/layout/Sidebar';

const ADMIN_ROUTES = [
   { to: ROUTES.adminDashboard, icon: LayoutDashboard, key: 'dashboard', exact: true as const },
   { to: ROUTES.adminUsers, icon: Users, key: 'users' },
   { to: ROUTES.adminTransactions, icon: Receipt, key: 'transactions' },
   { to: ROUTES.adminSettings, icon: SettingsIcon, key: 'settings' },
] as const;

export function AdminLayout() {
   const { t } = useTranslation('nav');

   return (
      <div className='min-h-screen flex bg-canvas'>
         <Sidebar
            items={ADMIN_ROUTES}
            title={t('adminPanel')}
            titleIcon={<Shield className='h-5 w-5 text-amber-400' />}
            variant='admin'
         />

         <div className='flex-1 flex flex-col overflow-hidden min-w-0'>
            <Navbar theme='admin' />
            <main className='flex-1 overflow-auto'>
               <Outlet />
            </main>
         </div>
      </div>
   );
}
