import { createRoute, lazyRouteComponent, redirect } from '@tanstack/react-router';
import { UserLayout } from '@/app/layouts/UserLayout';
import { ROUTES } from '@/app/routes';
import { PlaceholderPage } from '@/components/feedback/PlaceholderPage';
import { useAuthStore } from '@/features/auth/store';
import { rootRoute } from './rootRoute';

const userGroupRoute = createRoute({
   getParentRoute: () => rootRoute,
   id: 'user',
   beforeLoad: () => {
      const { isAuthenticated } = useAuthStore.getState();
      if (!isAuthenticated) throw redirect({ to: ROUTES.login });
   },
   component: UserLayout,
});

const dashboardRoute = createRoute({
   getParentRoute: () => userGroupRoute,
   path: ROUTES.dashboard,
   component: lazyRouteComponent(() => import('@/features/dashboard/pages/DashboardPage'), 'DashboardPage'),
});

const transactionsRoute = createRoute({
   getParentRoute: () => userGroupRoute,
   path: ROUTES.transactions,
   component: PlaceholderPage,
});

const categoriesRoute = createRoute({
   getParentRoute: () => userGroupRoute,
   path: ROUTES.categories,
   component: PlaceholderPage,
});

const accountsRoute = createRoute({
   getParentRoute: () => userGroupRoute,
   path: ROUTES.accounts,
   component: PlaceholderPage,
});

const budgetsRoute = createRoute({
   getParentRoute: () => userGroupRoute,
   path: ROUTES.budgets,
   component: PlaceholderPage,
});

const settingsRoute = createRoute({
   getParentRoute: () => userGroupRoute,
   path: ROUTES.settings,
   component: PlaceholderPage,
});

const showcaseRoute = createRoute({
   getParentRoute: () => userGroupRoute,
   path: ROUTES.showcase,
   component: lazyRouteComponent(() => import('@/features/showcase/pages/ShowcasePage'), 'ShowcasePage'),
});

export const userRouteTree = userGroupRoute.addChildren([
   dashboardRoute,
   transactionsRoute,
   categoriesRoute,
   accountsRoute,
   budgetsRoute,
   settingsRoute,
   showcaseRoute,
]);
