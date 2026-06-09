// src/components/error/ForbiddenPage.tsx

import { Link } from '@tanstack/react-router';
import { ShieldX } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { ROUTES } from '@/app/routes';
import { Button } from '@/components/ui/Button/Button';

export function ForbiddenPage() {
   const { t } = useTranslation('error');

   return (
      <div className='min-h-screen flex items-center justify-center bg-canvas p-4'>
         <div className='max-w-md w-full text-center space-y-4'>
            <ShieldX className='h-12 w-12 text-red-500 mx-auto' />
            <p className='text-sm font-medium text-fg-muted'>{t('error403')}</p>
            <h1 className='text-2xl font-bold text-fg'>{t('forbidden')}</h1>
            <p className='text-fg-muted'>{t('forbiddenDesc')}</p>
            <Link to={ROUTES.dashboard}>
               <Button>{t('goDashboard')}</Button>
            </Link>
         </div>
      </div>
   );
}
