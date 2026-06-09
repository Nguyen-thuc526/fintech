// src/features/auth/hooks.ts

import { useMutation } from '@tanstack/react-query';
import { useNavigate } from '@tanstack/react-router';
import { useEffect } from 'react';
import { ROUTES } from '@/app/routes';
import { loginApi, logoutApi, meApi, registerApi, tokenStorage } from './api';
import { useAuthStore } from './store';
import type { LoginInput, RegisterInput, UserRole } from './types';

// ============================================
// useAuth — Read auth state
// ============================================
export function useAuth() {
   const user = useAuthStore((s) => s.user);
   const token = useAuthStore((s) => s.token);
   const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
   const isInitializing = useAuthStore((s) => s.isInitializing);

   const hasRole = (role: UserRole) => user?.role === role;

   return {
      user,
      token,
      isAuthenticated,
      isInitializing,
      hasRole,
   };
}

// ============================================
// useLogin — Login mutation
// ============================================
export function useLogin() {
   const setAuth = useAuthStore((s) => s.setAuth);

   return useMutation({
      mutationFn: (input: LoginInput) => loginApi(input),
      onSuccess: ({ user, token }) => {
         tokenStorage.set(token);
         setAuth(user, token);
      },
   });
}

// ============================================
// useRegister
// ============================================
export function useRegister() {
   const setAuth = useAuthStore((s) => s.setAuth);

   return useMutation({
      mutationFn: (input: RegisterInput) => registerApi(input),
      onSuccess: ({ user, token }) => {
         tokenStorage.set(token);
         setAuth(user, token);
      },
   });
}

// ============================================
// useLogout
// ============================================
export function useLogout() {
   const clearAuth = useAuthStore((s) => s.clearAuth);
   const navigate = useNavigate();

   return useMutation({
      mutationFn: () => logoutApi(),
      onSuccess: () => {
         tokenStorage.remove();
         clearAuth();
         navigate({ to: ROUTES.login, replace: true });
      },
   });
}

// ============================================
// useAuthInit — Rehydrate auth khi app load
// Gọi 1 lần ở root, không gọi ở component khác
// ============================================
export function useAuthInit() {
   const setAuth = useAuthStore((s) => s.setAuth);
   const clearAuth = useAuthStore((s) => s.clearAuth);
   const setInitializing = useAuthStore((s) => s.setInitializing);

   useEffect(() => {
      const init = async () => {
         const token = tokenStorage.get();

         if (!token) {
            setInitializing(false);
            return;
         }

         try {
            const user = await meApi(token);
            setAuth(user, token);
         } catch {
            // Token invalid → clear
            tokenStorage.remove();
            clearAuth();
         } finally {
            setInitializing(false);
         }
      };

      init();
   }, [setAuth, clearAuth, setInitializing]);
}
