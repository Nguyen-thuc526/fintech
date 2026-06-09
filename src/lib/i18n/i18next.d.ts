import type accounts from './locales/en/accounts.json';
import type admin from './locales/en/admin.json';
import type auth from './locales/en/auth.json';
import type budgets from './locales/en/budgets.json';
import type categories from './locales/en/categories.json';
import type common from './locales/en/common.json';
import type dashboard from './locales/en/dashboard.json';
import type error from './locales/en/error.json';
import type nav from './locales/en/nav.json';
import type settings from './locales/en/settings.json';
import type transactions from './locales/en/transactions.json';

declare module 'i18next' {
   interface CustomTypeOptions {
      defaultNS: 'common';
      resources: {
         common: typeof common;
         nav: typeof nav;
         auth: typeof auth;
         dashboard: typeof dashboard;
         transactions: typeof transactions;
         categories: typeof categories;
         accounts: typeof accounts;
         budgets: typeof budgets;
         settings: typeof settings;
         admin: typeof admin;
         error: typeof error;
      };
   }
}
