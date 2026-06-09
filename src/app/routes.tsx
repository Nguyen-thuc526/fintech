// src/app/routes.ts

export const ROUTES = {
   // Public
   home: '/',

   // Auth (guest only)
   login: '/login',
   register: '/register',

   // User app
   dashboard: '/dashboard',
   transactions: '/transactions',
   transactionDetail: (id: string) => `/transactions/${id}`,
   categories: '/categories',
   accounts: '/accounts',
   budgets: '/budgets',
   settings: '/settings',
   showcase: '/showcase',

   // Admin app — prefix /admin
   adminDashboard: '/admin',
   adminUsers: '/admin/users',
   adminTransactions: '/admin/transactions',
   adminSettings: '/admin/settings',

   // Errors
   forbidden: '/403',
   notFound: '/404',
} as const;
