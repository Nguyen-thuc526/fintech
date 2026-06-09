// src/features/auth/schema.ts
import { z } from 'zod';

export const loginSchema = z.object({
   email: z.string().min(1, 'Email is required').email('Invalid email'),
   password: z.string().min(6, 'Password must be at least 6 characters'),
});

export const registerSchema = z.object({
   name: z.string().min(2, 'Name must be at least 2 characters'),
   email: z.string().min(1, 'Email is required').email('Invalid email'),
   password: z.string().min(6, 'Password must be at least 6 characters'),
});

// Infer types từ schema — single source of truth
export type LoginFormValues = z.infer<typeof loginSchema>;
export type RegisterFormValues = z.infer<typeof registerSchema>;
