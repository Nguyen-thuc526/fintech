import { Link, Outlet } from '@tanstack/react-router';
import { LayoutDashboard, Palette, Settings as SettingsIcon } from 'lucide-react';
import { ROUTES } from '@/app/routes';
import { cn } from '@/lib/cn';

const navItems = [
   { to: ROUTES.dashboard, icon: LayoutDashboard, label: 'Dashboard' },
   { to: ROUTES.settings, icon: SettingsIcon, label: 'Settings' },
   { to: ROUTES.showcase, icon: Palette, label: 'Showcase' },
] as const;

const baseNavClass = 'flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors';

export function RootLayout() {
   return (
      <div className='min-h-screen flex bg-slate-50'>
         <aside className='w-64 bg-white border-r border-slate-200 flex flex-col'>
            <div className='h-16 flex items-center px-6 border-b border-slate-200'>
               <h1 className='text-lg font-bold text-slate-900'>Finance Tracker</h1>
            </div>

            <nav className='flex-1 p-3 space-y-1'>
               {navItems.map((item) => (
                  <Link
                     key={item.to}
                     to={item.to}
                     className={cn(baseNavClass, 'text-slate-700 hover:bg-slate-100')}
                     activeProps={{ className: cn(baseNavClass, 'bg-slate-900 text-white') }}
                  >
                     <item.icon className='h-4 w-4' />
                     {item.label}
                  </Link>
               ))}
            </nav>
         </aside>

         <main className='flex-1 overflow-auto'>
            <Outlet />
         </main>
      </div>
   );
}
