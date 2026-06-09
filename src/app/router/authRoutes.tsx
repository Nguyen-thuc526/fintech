import { createRoute, lazyRouteComponent, redirect } from '@tanstack/react-router';
import { AuthLayout } from '@/app/layouts/AuthLayout';
import { ROUTES } from '@/app/routes';
import { useAuthStore } from '@/features/auth/store';
import { rootRoute } from './rootRoute';

const authGroupRoute = createRoute({
   getParentRoute: () => rootRoute,
   id: 'auth',
   beforeLoad: () => {
      const { isAuthenticated, user } = useAuthStore.getState();
      if (isAuthenticated) {
         throw redirect({ to: user?.role === 'admin' ? ROUTES.adminDashboard : ROUTES.dashboard });
      }
   },
   component: AuthLayout,
});

const loginRoute = createRoute({
   getParentRoute: () => authGroupRoute,
   path: ROUTES.login,
   component: lazyRouteComponent(() => import('@/features/auth/pages/LoginPage'), 'LoginPage'),
});

const registerRoute = createRoute({
   getParentRoute: () => authGroupRoute,
   path: ROUTES.register,
   component: lazyRouteComponent(() => import('@/features/auth/pages/RegisterPage'), 'RegisterPage'),
});

export const authRouteTree = authGroupRoute.addChildren([loginRoute, registerRoute]);
