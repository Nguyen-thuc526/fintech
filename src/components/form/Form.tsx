// src/components/form/Form.tsx
import type { ReactNode } from 'react';
import { type FieldValues, FormProvider, type SubmitHandler, type UseFormReturn } from 'react-hook-form';

type FormProps<T extends FieldValues> = {
   form: UseFormReturn<T>;
   onSubmit: SubmitHandler<T>;
   children: ReactNode;
   className?: string;
};

/**
 * Wrapper quanh react-hook-form FormProvider.
 *
 * - `form` từ useForm hook
 * - `onSubmit` được wrap bằng handleSubmit (tự validate trước)
 * - FormProvider cho phép FormField bên trong dùng useFormContext
 */
export function Form<T extends FieldValues>({ form, onSubmit, children, className }: FormProps<T>) {
   return (
      <FormProvider {...form}>
         <form onSubmit={form.handleSubmit(onSubmit)} className={className} noValidate>
            {children}
         </form>
      </FormProvider>
   );
}
