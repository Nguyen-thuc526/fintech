import i18n from 'i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import { initReactI18next } from 'react-i18next';

import accounts_en from './locales/en/accounts.json';
import admin_en from './locales/en/admin.json';
import auth_en from './locales/en/auth.json';
import budgets_en from './locales/en/budgets.json';
import categories_en from './locales/en/categories.json';
import common_en from './locales/en/common.json';
import dashboard_en from './locales/en/dashboard.json';
import error_en from './locales/en/error.json';
import nav_en from './locales/en/nav.json';
import settings_en from './locales/en/settings.json';
import transactions_en from './locales/en/transactions.json';

import accounts_vi from './locales/vi/accounts.json';
import admin_vi from './locales/vi/admin.json';
import auth_vi from './locales/vi/auth.json';
import budgets_vi from './locales/vi/budgets.json';
import categories_vi from './locales/vi/categories.json';
import common_vi from './locales/vi/common.json';
import dashboard_vi from './locales/vi/dashboard.json';
import error_vi from './locales/vi/error.json';
import nav_vi from './locales/vi/nav.json';
import settings_vi from './locales/vi/settings.json';
import transactions_vi from './locales/vi/transactions.json';

i18n
   .use(LanguageDetector)
   .use(initReactI18next)
   .init({
      resources: {
         en: {
            common: common_en,
            nav: nav_en,
            auth: auth_en,
            dashboard: dashboard_en,
            transactions: transactions_en,
            categories: categories_en,
            accounts: accounts_en,
            budgets: budgets_en,
            settings: settings_en,
            admin: admin_en,
            error: error_en,
         },
         vi: {
            common: common_vi,
            nav: nav_vi,
            auth: auth_vi,
            dashboard: dashboard_vi,
            transactions: transactions_vi,
            categories: categories_vi,
            accounts: accounts_vi,
            budgets: budgets_vi,
            settings: settings_vi,
            admin: admin_vi,
            error: error_vi,
         },
      },
      defaultNS: 'common',
      ns: [
         'common',
         'nav',
         'auth',
         'dashboard',
         'transactions',
         'categories',
         'accounts',
         'budgets',
         'settings',
         'admin',
         'error',
      ],
      fallbackLng: 'en',
      supportedLngs: ['en', 'vi'],
      interpolation: {
         escapeValue: false,
      },
      detection: {
         order: ['localStorage', 'navigator'],
         caches: ['localStorage'],
         lookupLocalStorage: 'i18n-lang',
      },
   });

export default i18n;
