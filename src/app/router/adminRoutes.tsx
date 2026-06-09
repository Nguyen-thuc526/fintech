import { createRoute, lazyRouteComponent, redirect } from '@tanstack/react-router';
import { AdminLayout } from '@/app/layouts/AdminLayout';
import { ROUTES } from '@/app/routes';
import { PlaceholderPage } from '@/components/feedback/PlaceholderPage';
import { useAuthStore } from '@/features/auth/store';
import { rootRoute } from './rootRoute';

const adminGroupRoute = createRoute({
   getParentRoute: () => rootRoute,
   id: 'admin',
   beforeLoad: () => {
      const { isAuthenticated, user } = useAuthStore.getState();
      if (!isAuthenticated) throw redirect({ to: ROUTES.login });
      if (user?.role !== 'admin') throw redirect({ to: ROUTES.forbidden });
   },
   component: AdminLayout,
});

const adminDashboardRoute = createRoute({
   getParentRoute: () => adminGroupRoute,
   path: ROUTES.adminDashboard,
   component: lazyRouteComponent(() => import('@/features/admin/pages/AdminDashboardPage'), 'AdminDashboardPage'),
});

const adminUsersRoute = createRoute({
   getParentRoute: () => adminGroupRoute,
   path: ROUTES.adminUsers,
   component: PlaceholderPage,
});

const adminTransactionsRoute = createRoute({
   getParentRoute: () => adminGroupRoute,
   path: ROUTES.adminTransactions,
   component: PlaceholderPage,
});

const adminSettingsRoute = createRoute({
   getParentRoute: () => adminGroupRoute,
   path: ROUTES.adminSettings,
   component: PlaceholderPage,
});

export const adminRouteTree = adminGroupRoute.addChildren([
   adminDashboardRoute,
   adminUsersRoute,
   adminTransactionsRoute,
   adminSettingsRoute,
]);
