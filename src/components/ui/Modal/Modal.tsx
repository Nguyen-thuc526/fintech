// src/components/ui/Modal/Modal.tsx

import * as DialogPrimitive from '@radix-ui/react-dialog';
import { X } from 'lucide-react';
import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { type ContentVariants, contentVariants, overlayVariants } from './Modal.variants';

// ============================================
// Modal Root — quản lý open state
// ============================================
type ModalProps = {
   open?: boolean;
   onOpenChange?: (open: boolean) => void;
   defaultOpen?: boolean;
   children: ReactNode;
};

function Modal({ open, onOpenChange, defaultOpen, children }: ModalProps) {
   return (
      <DialogPrimitive.Root open={open} onOpenChange={onOpenChange} defaultOpen={defaultOpen}>
         {children}
      </DialogPrimitive.Root>
   );
}

// ============================================
// Modal.Trigger — button để mở modal
// ============================================
const ModalTrigger = DialogPrimitive.Trigger;
// Re-export trực tiếp — Radix Trigger đã đủ tốt, không cần wrap

// ============================================
// Modal.Content — body chính
// ============================================
type ModalContentProps = HTMLAttributes<HTMLDivElement> &
   ContentVariants & {
      showCloseButton?: boolean;
   };

const ModalContent = forwardRef<HTMLDivElement, ModalContentProps>(function ModalContent(
   { className, children, size, showCloseButton = true, ...rest },
   ref,
) {
   return (
      <DialogPrimitive.Portal>
         {/* Overlay */}
         <DialogPrimitive.Overlay className={overlayVariants()} />

         {/* Content */}
         <DialogPrimitive.Content ref={ref} className={cn(contentVariants({ size }), className)} {...rest}>
            {children}

            {/* Close button (icon X góc phải) */}
            {showCloseButton && (
               <DialogPrimitive.Close
                  className={cn(
                     'absolute top-4 right-4',
                     'rounded-md p-1',
                     'text-slate-400 hover:text-slate-900 hover:bg-slate-100',
                     'transition-colors',
                     'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900',
                  )}
                  aria-label='Close'
               >
                  <X className='h-4 w-4' />
               </DialogPrimitive.Close>
            )}
         </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
   );
});

// ============================================
// Modal.Header — phần trên (title + description)
// ============================================
const ModalHeader = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(function ModalHeader(
   { className, ...rest },
   ref,
) {
   return <div ref={ref} className={cn('flex flex-col gap-1.5 p-6 pb-3', className)} {...rest} />;
});

// ============================================
// Modal.Title — heading
// ============================================
const ModalTitle = forwardRef<HTMLHeadingElement, HTMLAttributes<HTMLHeadingElement>>(function ModalTitle(
   { className, ...rest },
   ref,
) {
   return (
      <DialogPrimitive.Title asChild>
         <h2 ref={ref} className={cn('text-lg font-semibold text-slate-900 leading-none', className)} {...rest} />
      </DialogPrimitive.Title>
   );
});

// ============================================
// Modal.Description — text dưới title
// ============================================
const ModalDescription = forwardRef<HTMLParagraphElement, HTMLAttributes<HTMLParagraphElement>>(
   function ModalDescription({ className, ...rest }, ref) {
      return (
         <DialogPrimitive.Description asChild>
            <p ref={ref} className={cn('text-sm text-slate-500', className)} {...rest} />
         </DialogPrimitive.Description>
      );
   },
);

// ============================================
// Modal.Body — nội dung chính, scroll được
// ============================================
const ModalBody = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(function ModalBody(
   { className, ...rest },
   ref,
) {
   return <div ref={ref} className={cn('flex-1 overflow-y-auto px-6 py-2', className)} {...rest} />;
});

// ============================================
// Modal.Footer — actions (Cancel, Save)
// ============================================
const ModalFooter = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(function ModalFooter(
   { className, ...rest },
   ref,
) {
   return (
      <div
         ref={ref}
         className={cn('flex items-center justify-end gap-2', 'p-6 pt-3', 'border-t border-slate-100', className)}
         {...rest}
      />
   );
});

// ============================================
// Modal.Close — wrapper cho action đóng
// ============================================
const ModalClose = DialogPrimitive.Close;

// Dùng làm wrapper cho button Cancel: <ModalClose asChild><Button>Cancel</Button></ModalClose>

// ============================================
// Compound export
// ============================================
export {
   Modal,
   ModalBody,
   ModalClose,
   ModalContent,
   ModalDescription,
   ModalFooter,
   ModalHeader,
   ModalTitle,
   ModalTrigger,
};
