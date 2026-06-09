// src/components/form/FormField.tsx
import { cloneElement, type ReactElement } from 'react';
import { type FieldValues, type Path, useFormContext } from 'react-hook-form';

type FormFieldProps<T extends FieldValues> = {
   name: Path<T>;
   label?: string;
   helperText?: string;
   required?: boolean;
   children: ReactElement;
};

/**
 * Field wrapper tự động:
 * - Register field với react-hook-form
 * - Inject label, errorMessage vào child
 * - Pass register props (name, onChange, onBlur, ref) xuống child
 *
 * Child phải là một component compatible với register API.
 * (Input, Select, Textarea, ...)
 */
export function FormField<T extends FieldValues>({ name, label, helperText, required, children }: FormFieldProps<T>) {
   const {
      register,
      formState: { errors },
   } = useFormContext<T>();

   const error = errors[name];
   const errorMessage = error?.message as string | undefined;

   // Clone child, inject props
   return cloneElement(children, {
      label,
      helperText,
      required,
      errorMessage,
      ...register(name),
   });
}
