// src/components/feedback/LoadingScreen.tsx
import { Loader2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export function LoadingScreen() {
   const { t } = useTranslation('common');

   return (
      <div className='min-h-screen flex items-center justify-center bg-canvas'>
         <div className='flex flex-col items-center gap-3'>
            <Loader2 className='h-8 w-8 animate-spin text-fg-subtle' />
            <p className='text-sm text-fg-muted'>{t('loading')}</p>
         </div>
      </div>
   );
}
