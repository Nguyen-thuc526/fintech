import { createRoute, createRouter } from '@tanstack/react-router';
import { ROUTES } from '@/app/routes';
import { ErrorPage } from '@/components/error/ErrorPage';
import { ForbiddenPage } from '@/components/error/ForbiddenPage';
import { adminRouteTree } from './adminRoutes';
import { authRouteTree } from './authRoutes';
import { indexRoute, rootRoute } from './rootRoute';
import { userRouteTree } from './userRoutes';

const forbiddenRoute = createRoute({
   getParentRoute: () => rootRoute,
   path: ROUTES.forbidden,
   component: ForbiddenPage,
});

const routeTree = rootRoute.addChildren([indexRoute, authRouteTree, userRouteTree, adminRouteTree, forbiddenRoute]);

export const router = createRouter({
   routeTree,
   defaultErrorComponent: ErrorPage,
});

declare module '@tanstack/react-router' {
   interface Register {
      router: typeof router;
   }
}
