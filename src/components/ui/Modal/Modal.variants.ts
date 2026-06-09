// src/components/ui/Modal/Modal.variants.ts
import { cva, type VariantProps } from 'class-variance-authority';

// Overlay (backdrop)
export const overlayVariants = cva([
   'fixed inset-0 z-50',
   'bg-black/50 backdrop-blur-sm',
   // Animation
   'data-[state=open]:animate-in data-[state=closed]:animate-out',
   'data-[state=open]:fade-in-0 data-[state=closed]:fade-out-0',
]);

// Content (modal box)
export const contentVariants = cva(
   [
      // Position
      'fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-50',
      // Layout
      'w-full max-h-[85vh] flex flex-col',
      // Visual
      'bg-white rounded-lg shadow-xl',
      'border border-slate-200',
      // Animation
      'data-[state=open]:animate-in data-[state=closed]:animate-out',
      'data-[state=open]:fade-in-0 data-[state=closed]:fade-out-0',
      'data-[state=open]:zoom-in-95 data-[state=closed]:zoom-out-95',
   ],
   {
      variants: {
         size: {
            sm: 'max-w-sm',
            md: 'max-w-md',
            lg: 'max-w-lg',
            xl: 'max-w-xl',
            '2xl': 'max-w-2xl',
            full: 'max-w-[95vw] max-h-[95vh]',
         },
      },
      defaultVariants: {
         size: 'md',
      },
   },
);

export type ContentVariants = VariantProps<typeof contentVariants>;
