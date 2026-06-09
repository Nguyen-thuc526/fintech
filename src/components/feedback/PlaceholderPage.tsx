import { useTranslation } from 'react-i18next';

export function PlaceholderPage() {
   const { t } = useTranslation('common');

   return (
      <div className='p-8'>
         <h1 className='text-2xl font-bold text-fg mb-2'>{t('comingSoon')}</h1>
         <p className='text-fg-muted'>{t('underConstruction')}</p>
      </div>
   );
}
