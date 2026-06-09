// src/features/auth/api.ts
import type { LoginInput, RegisterInput, User } from './types';

// ============================================
// MOCK DATABASE
// Tháng 3 sẽ thay bằng real API calls
// ============================================
const MOCK_USERS: Array<User & { password: string }> = [
   {
      id: '1',
      email: 'user@test.com',
      password: '123456',
      name: 'User Test',
      role: 'user',
      createdAt: '2024-01-01T00:00:00Z',
   },
   {
      id: '2',
      email: 'admin@test.com',
      password: '123456',
      name: 'Admin Test',
      role: 'admin',
      createdAt: '2024-01-01T00:00:00Z',
   },
];

const STORAGE_KEY = 'auth_token';

// Helper: fake delay để giống API thật
const delay = (ms: number) => new Promise((r) => setTimeout(r, ms));

// Helper: generate token (mock JWT)
const generateToken = (userId: string): string => {
   return `mock_token_${userId}_${Date.now()}`;
};

// Helper: parse token để lấy userId (mock)
const parseToken = (token: string): string | null => {
   const match = token.match(/^mock_token_(\d+)_/);
   return match?.[1] ?? null;
};

// ============================================
// API METHODS
// ============================================

export async function loginApi(input: LoginInput): Promise<{ user: User; token: string }> {
   await delay(800);

   const found = MOCK_USERS.find((u) => u.email === input.email && u.password === input.password);

   if (!found) {
      throw new Error('Invalid email or password');
   }

   // Loại bỏ password trước khi trả về
   const { password: _, ...user } = found;
   const token = generateToken(user.id);

   return { user, token };
}

export async function registerApi(input: RegisterInput): Promise<{ user: User; token: string }> {
   await delay(800);

   if (MOCK_USERS.some((u) => u.email === input.email)) {
      throw new Error('Email already exists');
   }

   const newUser: User = {
      id: String(MOCK_USERS.length + 1),
      email: input.email,
      name: input.name,
      role: 'user',
      createdAt: new Date().toISOString(),
   };

   MOCK_USERS.push({ ...newUser, password: input.password });

   const token = generateToken(newUser.id);
   return { user: newUser, token };
}

export async function meApi(token: string): Promise<User> {
   await delay(300);

   const userId = parseToken(token);
   if (!userId) {
      throw new Error('Invalid token');
   }

   const found = MOCK_USERS.find((u) => u.id === userId);
   if (!found) {
      throw new Error('User not found');
   }

   const { password: _, ...user } = found;
   return user;
}

export async function logoutApi(): Promise<void> {
   await delay(200);
   // Real backend sẽ invalidate token. Mock không cần làm gì.
}

// ============================================
// TOKEN STORAGE
// Tách riêng để có thể swap (localStorage → cookie)
// ============================================

export const tokenStorage = {
   get(): string | null {
      return localStorage.getItem(STORAGE_KEY);
   },
   set(token: string): void {
      localStorage.setItem(STORAGE_KEY, token);
   },
   remove(): void {
      localStorage.removeItem(STORAGE_KEY);
   },
};
