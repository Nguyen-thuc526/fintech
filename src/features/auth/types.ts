// src/features/auth/types.ts

export type UserRole = 'user' | 'admin';

export type User = {
   id: string;
   email: string;
   name: string;
   role: UserRole;
   createdAt: string;
};

export type LoginInput = {
   email: string;
   password: string;
};

export type RegisterInput = {
   email: string;
   password: string;
   name: string;
};

export type AuthState = {
   user: User | null;
   token: string | null;
   isAuthenticated: boolean;
   isInitializing: boolean; // true khi đang rehydrate session từ localStorage
};
