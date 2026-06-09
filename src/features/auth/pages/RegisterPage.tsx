// src/pages/auth/RegisterPage.tsx

import { zodResolver } from '@hookform/resolvers/zod';
import { Link, useNavigate } from '@tanstack/react-router';
import { useForm } from 'react-hook-form';
import { ROUTES } from '@/app/routes';
import { Button } from '@/components/ui/Button/Button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { useRegister } from '@/features/auth/hooks';
import { type RegisterFormValues, registerSchema } from '@/features/auth/schema';

export function RegisterPage() {
   const navigate = useNavigate();
   const register_ = useRegister(); // rename vì conflict với useForm.register

   const {
      register,
      handleSubmit,
      formState: { errors },
   } = useForm<RegisterFormValues>({
      resolver: zodResolver(registerSchema),
   });

   const onSubmit = (values: RegisterFormValues) => {
      register_.mutate(values, {
         onSuccess: () => navigate({ to: ROUTES.dashboard, replace: true }),
      });
   };

   return (
      <Card>
         <CardHeader>
            <CardTitle>Create account</CardTitle>
            <CardDescription>Start managing your finances today.</CardDescription>
         </CardHeader>
         <CardContent>
            <form onSubmit={handleSubmit(onSubmit)} className='space-y-4'>
               <Input label='Name' placeholder='Your name' errorMessage={errors.name?.message} {...register('name')} />
               <Input
                  label='Email'
                  type='email'
                  placeholder='you@example.com'
                  errorMessage={errors.email?.message}
                  {...register('email')}
               />
               <Input
                  label='Password'
                  type='password'
                  placeholder='••••••••'
                  errorMessage={errors.password?.message}
                  helperText='At least 6 characters'
                  {...register('password')}
               />

               {register_.isError && (
                  <p className='text-sm text-red-600 dark:text-red-400'>
                     {register_.error instanceof Error ? register_.error.message : 'Register failed'}
                  </p>
               )}

               <Button type='submit' fullWidth loading={register_.isPending}>
                  Create account
               </Button>

               <p className='text-sm text-center text-fg-muted'>
                  Already have an account?{' '}
                  <Link to={ROUTES.login} className='text-fg font-medium hover:underline'>
                     Login
                  </Link>
               </p>
            </form>
         </CardContent>
      </Card>
   );
}
