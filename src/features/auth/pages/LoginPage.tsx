// src/pages/auth/LoginPage.tsx

import { zodResolver } from '@hookform/resolvers/zod';
import { Link, useNavigate } from '@tanstack/react-router';
import { useForm } from 'react-hook-form';
import { ROUTES } from '@/app/routes';
import { Button } from '@/components/ui/Button/Button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { useLogin } from '@/features/auth/hooks';
import { type LoginFormValues, loginSchema } from '@/features/auth/schema';

export function LoginPage() {
   const navigate = useNavigate();
   const login = useLogin();

   const {
      register,
      handleSubmit,
      formState: { errors },
   } = useForm<LoginFormValues>({
      resolver: zodResolver(loginSchema),
   });

   const onSubmit = (values: LoginFormValues) => {
      login.mutate(values, {
         onSuccess: ({ user }) => {
            const target = user.role === 'admin' ? ROUTES.adminDashboard : ROUTES.dashboard;
            navigate({ to: target, replace: true });
         },
      });
   };

   return (
      <Card>
         <CardHeader>
            <CardTitle>Login</CardTitle>
            <CardDescription>Welcome back. Enter your credentials.</CardDescription>
         </CardHeader>
         <CardContent>
            <form onSubmit={handleSubmit(onSubmit)} className='space-y-4'>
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
                  {...register('password')}
               />

               {login.isError && (
                  <p className='text-sm text-red-600 dark:text-red-400'>
                     {login.error instanceof Error ? login.error.message : 'Login failed'}
                  </p>
               )}

               <Button type='submit' fullWidth loading={login.isPending}>
                  Login
               </Button>

               <p className='text-sm text-center text-fg-muted'>
                  Don't have an account?{' '}
                  <Link to={ROUTES.register} className='text-fg font-medium hover:underline'>
                     Register
                  </Link>
               </p>

               <div className='text-xs text-fg-muted bg-surface-alt p-3 rounded-md'>
                  <p className='font-medium mb-1'>Test accounts:</p>
                  <p>User: user@test.com / 123456</p>
                  <p>Admin: admin@test.com / 123456</p>
               </div>
            </form>
         </CardContent>
      </Card>
   );
}
