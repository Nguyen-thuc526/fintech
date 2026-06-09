import { createRootRoute, createRoute, Outlet, redirect } from '@tanstack/react-router';
import { ROUTES } from '@/app/routes';
import { NotFoundPage } from '@/components/error/NotFoundPage';
import { useAuthStore } from '@/features/auth/store';

export const rootRoute = createRootRoute({
   component: () => <Outlet />,
   notFoundComponent: NotFoundPage,
});

export const indexRoute = createRoute({
   getParentRoute: () => rootRoute,
   path: '/',
   beforeLoad: () => {
      const { isAuthenticated, user } = useAuthStore.getState();
      if (!isAuthenticated) throw redirect({ to: ROUTES.login });
      throw redirect({ to: user?.role === 'admin' ? ROUTES.adminDashboard : ROUTES.dashboard });
   },
});
