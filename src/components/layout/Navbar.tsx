import { useRouterState } from '@tanstack/react-router';
import type { ParseKeys } from 'i18next';
import { LogOut, Moon, Sun } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { ROUTES } from '@/app/routes';
import { Button } from '@/components/ui/Button/Button';
import { useAuth, useLogout } from '@/features/auth/hooks';
import { cn } from '@/lib/cn';
import { useLanguage } from '@/lib/i18n/useLanguage';
import { useTheme } from '@/lib/theme';

const PAGE_TITLE_KEYS: Record<string, ParseKeys<'nav'>> = {
   [ROUTES.dashboard]: 'dashboard',
   [ROUTES.transactions]: 'transactions',
   [ROUTES.categories]: 'categories',
   [ROUTES.accounts]: 'accounts',
   [ROUTES.budgets]: 'budgets',
   [ROUTES.settings]: 'settings',
   [ROUTES.showcase]: 'showcase',
   [ROUTES.adminDashboard]: 'dashboard',
   [ROUTES.adminUsers]: 'users',
   [ROUTES.adminTransactions]: 'transactions',
   [ROUTES.adminSettings]: 'settings',
};

type NavbarProps = {
   theme?: 'default' | 'admin';
};

export function Navbar({ theme = 'default' }: NavbarProps) {
   const { t: tNav } = useTranslation('nav');
   const { t: tCommon } = useTranslation('common');
   const { user } = useAuth();
   const logout = useLogout();
   const { location } = useRouterState();
   const { currentLanguage, setLanguage, languages } = useLanguage();
   const { theme: appTheme, toggleTheme } = useTheme();

   const titleKey = PAGE_TITLE_KEYS[location.pathname];
   const pageTitle = titleKey ? tNav(titleKey) : '';
   const isAdmin = theme === 'admin';

   const nextLanguage = languages.find((l) => l.code !== currentLanguage) ?? languages[0];
   const currentLang = languages.find((l) => l.code === currentLanguage) ?? languages[0];

   return (
      <header className='h-16 flex items-center justify-between px-6 border-b border-line bg-surface shrink-0'>
         <h2 className='text-lg font-semibold text-fg'>{pageTitle}</h2>

         <div className='flex items-center gap-2'>
            {/* Theme toggle */}
            <button
               type='button'
               onClick={toggleTheme}
               className='flex items-center justify-center h-8 w-8 rounded-md text-fg-muted hover:text-fg hover:bg-surface-alt transition-colors'
               title={appTheme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
            >
               {appTheme === 'light' ? <Moon className='h-4 w-4' /> : <Sun className='h-4 w-4' />}
            </button>

            {/* Language switcher */}
            <button
               type='button'
               onClick={() => setLanguage(nextLanguage.code)}
               className='flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium text-fg-muted hover:text-fg hover:bg-surface-alt transition-colors'
               title={`Switch to ${nextLanguage.label}`}
            >
               <img src={currentLang.flag} alt={currentLang.label} className='h-5 w-5 rounded-sm object-cover' />
            </button>

            <div className='w-px h-5 bg-line' />

            {/* User info */}
            <div className='flex items-center gap-2.5'>
               {/* Avatar: đảo ngược theo theme — vẫn cần dark: tường minh */}
               <div
                  className={cn(
                     'h-8 w-8 rounded-full flex items-center justify-center shrink-0',
                     isAdmin ? 'bg-amber-500' : 'bg-slate-900 dark:bg-slate-100',
                  )}
               >
                  <span
                     className={cn('text-xs font-bold', isAdmin ? 'text-slate-900' : 'text-white dark:text-slate-900')}
                  >
                     {user?.name?.charAt(0)?.toUpperCase() ?? '?'}
                  </span>
               </div>
               <div>
                  <p className='text-sm font-medium text-fg leading-tight'>{user?.name}</p>
                  <p className='text-xs text-fg-muted leading-tight'>{user?.email}</p>
               </div>
            </div>

            <Button
               variant='ghost'
               size='sm'
               leftIcon={<LogOut className='h-4 w-4' />}
               onClick={() => logout.mutate()}
               loading={logout.isPending}
               className='min-w-28 justify-center'
            >
               {tCommon('logout')}
            </Button>
         </div>
      </header>
   );
}
