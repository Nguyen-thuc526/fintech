// src/components/ui/Card/Card.variants.ts
import { cva, type VariantProps } from 'class-variance-authority';

export const cardVariants = cva(['rounded-lg border bg-surface'], {
   variants: {
      variant: {
         default: 'border-line shadow-sm',
         outlined: 'border-line-strong',
         elevated: 'border-transparent shadow-md',
      },
      padding: {
         none: '',
         sm: 'p-4',
         md: 'p-6',
         lg: 'p-8',
      },
   },
   defaultVariants: {
      variant: 'default',
      padding: 'none',
   },
});

export type CardVariants = VariantProps<typeof cardVariants>;
