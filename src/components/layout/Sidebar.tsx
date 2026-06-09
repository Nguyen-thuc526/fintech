import { Link } from '@tanstack/react-router';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { cn } from '@/lib/cn';

export type SidebarItem = {
   to: string;
   icon: LucideIcon;
   key: string;
   exact?: true;
};

type SidebarVariant = 'user' | 'admin';

type SidebarProps = {
   items: readonly SidebarItem[];
   title: string;
   titleIcon?: React.ReactNode;
   variant?: SidebarVariant;
};

const styles = {
   user: {
      aside: 'bg-surface border-r border-line',
      header: 'border-b border-line',
      title: 'text-fg',
      button: 'text-fg-muted hover:text-fg hover:bg-surface-alt',
      inactive: 'text-fg-muted hover:bg-surface-alt hover:text-fg',
      active: 'bg-slate-900 text-white hover:bg-slate-700 dark:bg-slate-700 dark:hover:bg-slate-500',
   },
   admin: {
      aside: 'bg-slate-900 dark:bg-slate-950 text-white border-r border-slate-700',
      header: 'border-b border-slate-700',
      title: 'text-white',
      button: 'text-slate-400 hover:text-white hover:bg-slate-800',
      inactive: 'text-slate-300 hover:bg-slate-800 hover:text-white',
      active: 'bg-amber-500 text-slate-900 hover:bg-amber-300',
   },
} satisfies Record<SidebarVariant, Record<string, string>>;

export function Sidebar({ items, title, titleIcon, variant = 'user' }: SidebarProps) {
   const { t } = useTranslation('nav');
   const [collapsed, setCollapsed] = useState(false);
   const s = styles[variant];

   return (
      <aside
         className={cn(
            'flex flex-col shrink-0 transition-all duration-300',
            s.aside,
            collapsed ? 'w-16' : 'w-64',
         )}
      >
         <div className={cn('h-16 flex items-center px-3', s.header)}>
            {titleIcon && (
               <span
                  className={cn(
                     'shrink-0 transition-all duration-200',
                     collapsed ? 'hidden' : 'mr-2',
                  )}
               >
                  {titleIcon}
               </span>
            )}
            <span
               className={cn(
                  'flex-1 text-lg font-bold whitespace-nowrap transition-all duration-200',
                  s.title,
                  collapsed ? 'max-w-0 overflow-hidden opacity-0' : 'max-w-full opacity-100',
               )}
            >
               {title}
            </span>
            <button
               type='button'
               onClick={() => setCollapsed(!collapsed)}
               className={cn(
                  'flex items-center justify-center h-8 w-8 rounded-md transition-colors shrink-0',
                  s.button,
                  collapsed && 'mx-auto',
               )}
               title={collapsed ? t('expand') : t('collapse')}
            >
               {collapsed ? <ChevronRight className='h-4 w-4' /> : <ChevronLeft className='h-4 w-4' />}
            </button>
         </div>

         <nav className='flex-1 p-2 space-y-0.5'>
            {items.map((item) => (
               <Link
                  key={item.to}
                  to={item.to}
                  {...(item.exact ? { activeOptions: { exact: true } } : {})}
                  className={cn(
                     'flex items-center rounded-md text-sm font-medium transition-all duration-200 h-9',
                     collapsed ? 'justify-center px-0' : 'gap-3 px-3',
                  )}
                  title={collapsed ? t(item.key as Parameters<typeof t>[0]) : undefined}
                  inactiveProps={{ className: s.inactive }}
                  activeProps={{ className: s.active }}
               >
                  <item.icon className='h-4 w-4 shrink-0' />
                  <span
                     className={cn(
                        'whitespace-nowrap transition-all duration-200',
                        collapsed ? 'max-w-0 overflow-hidden opacity-0' : 'max-w-full opacity-100',
                     )}
                  >
                     {t(item.key as Parameters<typeof t>[0])}
                  </span>
               </Link>
            ))}
         </nav>
      </aside>
   );
}
