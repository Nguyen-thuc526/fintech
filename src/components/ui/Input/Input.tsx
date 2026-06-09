// src/components/ui/Input/Input.tsx
import { forwardRef, type InputHTMLAttributes, type ReactNode, useId } from 'react';
import { cn } from '@/lib/cn';
import {
   containerVariants,
   floatingLabelVariants,
   helperTextVariants,
   type InputVariants,
   iconVariants,
   inputVariants,
   labelVariants,
} from './Input.variants';

export type InputProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> &
   InputVariants & {
      label?: string;
      labelVariant?: 'top' | 'floating';
      helperText?: string | undefined;
      errorMessage?: string | undefined;
      containerClassName?: string;
      prefixIcon?: ReactNode;
      suffixIcon?: ReactNode;
   };

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
   {
      // Variants
      variant,
      size,
      // Existing props
      label,
      labelVariant = 'top',
      helperText,
      errorMessage,
      containerClassName,
      // MỚI
      prefixIcon,
      suffixIcon,
      // HTML props intervened
      id: providedId,
      required,
      disabled,
      className,
      'aria-describedby': ariaDescribedByProp,
      // Rest
      ...rest
   },
   ref,
) {
   const generatedId = useId();
   const id = providedId ?? generatedId;
   const helperTextId = `${id}-helper`;
   const errorMessageId = `${id}-error`;
   const isFloating = labelVariant === 'floating';
   const effectiveVariant = errorMessage ? 'error' : (variant ?? 'default');
   const effectiveSize = size ?? 'md';

   const messageToShow = errorMessage ?? helperText;
   const messageId = errorMessage ? errorMessageId : helperTextId;

   const ariaDescribedBy =
      [messageToShow ? messageId : null, ariaDescribedByProp].filter(Boolean).join(' ') || undefined;

   // MỚI: derive flags
   const hasPrefix = Boolean(prefixIcon);
   const hasSuffix = Boolean(suffixIcon);

   return (
      <div className={cn(containerVariants({ disabled }), containerClassName)}>
         {/* Mode top: label trên input như cũ */}
         {label && !isFloating && (
            <label htmlFor={id} className={labelVariants({ variant: effectiveVariant })}>
               {label}
               {required && <span className='text-red-600 ml-0.5'>*</span>}
            </label>
         )}

         <div className='relative'>
            {prefixIcon && (
               <span className={iconVariants({ position: 'prefix', size: effectiveSize })} aria-hidden='true'>
                  {prefixIcon}
               </span>
            )}

            <input
               ref={ref}
               id={id}
               required={required}
               disabled={disabled}
               // MỚI: thêm class 'peer' khi floating mode
               className={cn(
                  inputVariants({ variant: effectiveVariant, size, hasPrefix, hasSuffix }),
                  isFloating && 'peer',
                  className,
               )}
               // MỚI: placeholder=" " (1 dấu cách) để :placeholder-shown hoạt động
               placeholder={isFloating ? ' ' : rest.placeholder}
               aria-invalid={errorMessage ? true : undefined}
               aria-describedby={ariaDescribedBy}
               {...rest}
            />

            {/* Mode floating: label nằm trong input wrapper */}
            {label && isFloating && (
               <label htmlFor={id} className={floatingLabelVariants({ variant: effectiveVariant })}>
                  {label}
                  {required && <span className='ml-0.5'>*</span>}
               </label>
            )}

            {suffixIcon && (
               <span className={iconVariants({ position: 'suffix', size: effectiveSize })} aria-hidden='true'>
                  {suffixIcon}
               </span>
            )}
         </div>

         {messageToShow && (
            <p id={messageId} className={helperTextVariants({ variant: effectiveVariant })}>
               {messageToShow}
            </p>
         )}
      </div>
   );
});
