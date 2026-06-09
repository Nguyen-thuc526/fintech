// src/components/error/ErrorPage.tsx

import { Link } from '@tanstack/react-router';
import { AlertCircle } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { ROUTES } from '@/app/routes';
import { Button } from '../ui/Button/Button';

type ErrorPageProps = {
   error: Error;
   reset: () => void;
};

export function ErrorPage({ error, reset }: ErrorPageProps) {
   const { t } = useTranslation('error');

   return (
      <div className='min-h-screen flex items-center justify-center bg-canvas p-4'>
         <div className='max-w-md w-full text-center space-y-4'>
            <AlertCircle className='h-12 w-12 text-red-500 mx-auto' />
            <h1 className='text-2xl font-bold text-fg'>{t('generic')}</h1>
            <p className='text-fg-muted'>{error.message || t('genericDesc')}</p>

            <div className='flex gap-2 justify-center pt-2'>
               <Button variant='outline' onClick={reset}>
                  {t('tryAgain')}
               </Button>
               <Link to={ROUTES.home}>
                  <Button>{t('goHome')}</Button>
               </Link>
            </div>
         </div>
      </div>
   );
}
