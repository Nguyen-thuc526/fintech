// src/components/ui/Card/Card.tsx
import { forwardRef, type HTMLAttributes } from 'react';
import { cn } from '@/lib/cn';
import { type CardVariants, cardVariants } from './Card.variants';

export type CardProps = HTMLAttributes<HTMLDivElement> & CardVariants;

const Card = forwardRef<HTMLDivElement, CardProps>(function Card({ variant, padding, className, ...rest }, ref) {
   return <div ref={ref} className={cn(cardVariants({ variant, padding }), className)} {...rest} />;
});

export type CardHeaderProps = HTMLAttributes<HTMLDivElement>;

const CardHeader = forwardRef<HTMLDivElement, CardHeaderProps>(function CardHeader({ className, ...rest }, ref) {
   return <div ref={ref} className={cn('flex flex-col gap-1.5 p-6 pb-3', className)} {...rest} />;
});

export type CardTitleProps = HTMLAttributes<HTMLHeadingElement>;

const CardTitle = forwardRef<HTMLHeadingElement, CardTitleProps>(function CardTitle({ className, ...rest }, ref) {
   return <h3 ref={ref} className={cn('text-lg font-semibold leading-none text-fg', className)} {...rest} />;
});

export type CardDescriptionProps = HTMLAttributes<HTMLParagraphElement>;

const CardDescription = forwardRef<HTMLParagraphElement, CardDescriptionProps>(function CardDescription(
   { className, ...rest },
   ref,
) {
   return <p ref={ref} className={cn('text-sm text-fg-muted', className)} {...rest} />;
});

export type CardContentProps = HTMLAttributes<HTMLDivElement>;

const CardContent = forwardRef<HTMLDivElement, CardContentProps>(function CardContent({ className, ...rest }, ref) {
   return <div ref={ref} className={cn('p-6 pt-3', className)} {...rest} />;
});

export type CardFooterProps = HTMLAttributes<HTMLDivElement>;

const CardFooter = forwardRef<HTMLDivElement, CardFooterProps>(function CardFooter({ className, ...rest }, ref) {
   return <div ref={ref} className={cn('flex items-center p-6 pt-3 border-t border-line', className)} {...rest} />;
});

export { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle };
