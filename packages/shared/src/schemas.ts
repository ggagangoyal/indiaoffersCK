import { z } from 'zod';

export const SignupSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  ref: z.string().optional(),
});

export const LoginSchema = z.object({
  email: z.string().email(),
  password: z.string(),
});

export const DealCreateSchema = z.object({
  merchantId: z.string(),
  title: z.string(),
  description: z.string().optional(),
  category: z.string().optional(),
  url: z.string().url(),
  cashbackRate: z.number().min(0).max(1),
  active: z.boolean().default(true),
  tags: z.array(z.string()).optional(),
});

export type SignupPayload = z.infer<typeof SignupSchema>;
export type LoginPayload = z.infer<typeof LoginSchema>;
