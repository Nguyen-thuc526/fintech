import { cva, type VariantProps } from 'class-variance-authority';

export const buttonVariants = cva(
   [
      'inline-flex items-center justify-center gap-2',
      'rounded-md font-medium',
      'transition-colors',
      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-canvas',
      'disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none',
   ],
   {
      variants: {
         variant: {
            // primary đảo ngược theo theme (dark bg ↔ light bg) nên vẫn cần dark: tường minh
            primary: [
               'bg-slate-900 text-white hover:bg-slate-800 focus-visible:ring-slate-900',
               'dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white dark:focus-visible:ring-slate-300',
            ],
            secondary: [
               'bg-surface-alt text-fg hover:bg-slate-200 dark:hover:bg-slate-700 focus-visible:ring-slate-400',
            ],
            outline: [
               'border border-line-strong bg-transparent text-fg hover:bg-surface-alt focus-visible:ring-slate-400',
            ],
            ghost: ['bg-transparent text-fg hover:bg-surface-alt focus-visible:ring-slate-400'],
            destructive: ['bg-red-600 text-white hover:bg-red-700 focus-visible:ring-red-600'],
            link: [
               'bg-transparent text-blue-600 dark:text-blue-400 underline hover:no-underline focus-visible:ring-blue-600',
            ],
         },
         size: {
            sm: 'h-8 px-3 text-sm',
            md: 'h-10 px-4 text-sm',
            lg: 'h-12 px-6 text-base',
            icon: 'h-10 w-10 p-0',
         },
         fullWidth: {
            true: 'w-full',
            false: '',
         },
      },
      defaultVariants: {
         variant: 'primary',
         size: 'md',
         fullWidth: false,
      },
   },
);

export type ButtonVariants = VariantProps<typeof buttonVariants>;
