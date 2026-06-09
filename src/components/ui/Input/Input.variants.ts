// src/components/ui/Input/Input.variants.ts
import { cva, type VariantProps } from 'class-variance-authority';

export const containerVariants = cva('flex flex-col gap-1.5', {
   variants: {
      disabled: {
         true: 'opacity-50 cursor-not-allowed',
         false: '',
      },
   },
   defaultVariants: {
      disabled: false,
   },
});

export const labelVariants = cva('text-sm font-medium', {
   variants: {
      variant: {
         default: 'text-fg',
         error: 'text-red-600 dark:text-red-400',
      },
   },
   defaultVariants: {
      variant: 'default',
   },
});

export const inputVariants = cva(
   [
      'w-full rounded-md border bg-surface text-fg',
      'transition-colors',
      'placeholder:text-fg-subtle',
      'focus-visible:outline-none',
      'disabled:cursor-not-allowed',
   ],
   {
      variants: {
         variant: {
            default: ['border-line-strong', 'focus-visible:border-fg focus-visible:border-2'],
            error: [
               'border-red-500 dark:border-red-700',
               'focus-visible:border-red-600 dark:focus-visible:border-red-500 focus-visible:border-2',
            ],
         },
         size: {
            sm: 'h-8 text-sm',
            md: 'h-10 text-sm',
            lg: 'h-12 text-base',
         },
         hasPrefix: {
            true: '',
            false: '',
         },
         hasSuffix: {
            true: '',
            false: '',
         },
      },
      compoundVariants: [
         { hasPrefix: false, hasSuffix: false, size: 'sm', class: 'px-3' },
         { hasPrefix: false, hasSuffix: false, size: 'md', class: 'px-3' },
         { hasPrefix: false, hasSuffix: false, size: 'lg', class: 'px-4' },

         { hasPrefix: true, hasSuffix: false, size: 'sm', class: 'pl-9 pr-3' },
         { hasPrefix: true, hasSuffix: false, size: 'md', class: 'pl-10 pr-3' },
         { hasPrefix: true, hasSuffix: false, size: 'lg', class: 'pl-11 pr-4' },

         { hasPrefix: false, hasSuffix: true, size: 'sm', class: 'pl-3 pr-9' },
         { hasPrefix: false, hasSuffix: true, size: 'md', class: 'pl-3 pr-10' },
         { hasPrefix: false, hasSuffix: true, size: 'lg', class: 'pl-4 pr-11' },

         { hasPrefix: true, hasSuffix: true, size: 'sm', class: 'pl-9 pr-9' },
         { hasPrefix: true, hasSuffix: true, size: 'md', class: 'pl-10 pr-10' },
         { hasPrefix: true, hasSuffix: true, size: 'lg', class: 'pl-11 pr-11' },
      ],
      defaultVariants: {
         variant: 'default',
         size: 'md',
         hasPrefix: false,
         hasSuffix: false,
      },
   },
);

export const floatingLabelVariants = cva(
   [
      'absolute left-3 top-1/2 -translate-y-1/2',
      'pointer-events-none',
      'bg-surface px-1',
      'transition-all duration-200',
      'text-sm text-fg-subtle',
   ],
   {
      variants: {
         variant: {
            default: [
               'peer-focus:text-fg peer-focus:text-xs peer-focus:top-0 peer-focus:left-2.5',
               'peer-[:not(:placeholder-shown)]:text-fg peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:left-2.5',
            ],
            error: [
               'text-red-600 dark:text-red-400',
               'peer-focus:text-red-600 dark:peer-focus:text-red-400 peer-focus:text-xs peer-focus:top-0 peer-focus:left-2.5',
               'peer-[:not(:placeholder-shown)]:text-red-600 dark:peer-[:not(:placeholder-shown)]:text-red-400 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:left-2.5',
            ],
         },
      },
      defaultVariants: {
         variant: 'default',
      },
   },
);

export const helperTextVariants = cva('text-xs', {
   variants: {
      variant: {
         default: 'text-fg-muted',
         error: 'text-red-600 dark:text-red-400',
      },
   },
   defaultVariants: {
      variant: 'default',
   },
});

export const iconVariants = cva(
   ['absolute top-1/2 -translate-y-1/2', 'flex items-center justify-center', 'pointer-events-none', 'text-fg-subtle'],
   {
      variants: {
         position: {
            prefix: '',
            suffix: '',
         },
         size: {
            sm: '',
            md: '',
            lg: '',
         },
      },
      compoundVariants: [
         { position: 'prefix', size: 'sm', class: 'left-2.5' },
         { position: 'prefix', size: 'md', class: 'left-3' },
         { position: 'prefix', size: 'lg', class: 'left-3.5' },
         { position: 'suffix', size: 'sm', class: 'right-2.5' },
         { position: 'suffix', size: 'md', class: 'right-3' },
         { position: 'suffix', size: 'lg', class: 'right-3.5' },
      ],
      defaultVariants: {
         position: 'prefix',
         size: 'md',
      },
   },
);

export type InputVariants = VariantProps<typeof inputVariants>;
