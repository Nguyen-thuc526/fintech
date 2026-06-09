import { Loader2 } from 'lucide-react';
import { type ButtonHTMLAttributes, forwardRef, type ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { type ButtonVariants, buttonVariants } from './Button.variants';

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> &
   ButtonVariants & {
      loading?: boolean;
      iconOnly?: boolean;
      leftIcon?: ReactNode;
      rightIcon?: ReactNode;
   };

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
   {
      variant,
      size,
      fullWidth,
      loading = false,
      iconOnly = false,

      leftIcon,
      rightIcon,
      disabled,
      className,
      children,
      type = 'button',
      ...rest
   },
   ref,
) {
   const isDisabled = disabled || loading;

   return (
      <button
         ref={ref}
         type={type}
         disabled={isDisabled}
         aria-busy={loading}
         className={cn(buttonVariants({ variant, size, fullWidth }), className)}
         {...rest}
      >
         {loading ? (
            <Loader2 className='h-4 w-4 animate-spin' aria-hidden='true' />
         ) : (
            leftIcon && <span aria-hidden='true'>{leftIcon}</span>
         )}

         {!iconOnly && children}

         {!loading && rightIcon && <span aria-hidden='true'>{rightIcon}</span>}
      </button>
   );
});
