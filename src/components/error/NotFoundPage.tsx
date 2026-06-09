// src/components/error/NotFoundPage.tsx
import { Link } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';
import { ROUTES } from '@/app/routes';
import { Button } from '../ui/Button/Button';

export function NotFoundPage() {
   const { t } = useTranslation('error');

   return (
      <div className='min-h-screen flex items-center justify-center bg-canvas p-4'>
         <div className='max-w-md w-full text-center space-y-4'>
            <p className='text-7xl font-bold text-slate-300 dark:text-slate-700'>404</p>
            <h1 className='text-2xl font-bold text-fg'>{t('notFound')}</h1>
            <p className='text-fg-muted'>{t('notFoundDesc')}</p>
            <Link to={ROUTES.home}>
               <Button>{t('goHome')}</Button>
            </Link>
         </div>
      </div>
   );
}
