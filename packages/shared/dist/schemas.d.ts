import { z } from 'zod';
export declare const SignupSchema: z.ZodObject<{
    email: z.ZodString;
    password: z.ZodString;
    ref: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    email: string;
    password: string;
    ref?: string | undefined;
}, {
    email: string;
    password: string;
    ref?: string | undefined;
}>;
export declare const LoginSchema: z.ZodObject<{
    email: z.ZodString;
    password: z.ZodString;
}, "strip", z.ZodTypeAny, {
    email: string;
    password: string;
}, {
    email: string;
    password: string;
}>;
export declare const DealCreateSchema: z.ZodObject<{
    merchantId: z.ZodString;
    title: z.ZodString;
    description: z.ZodOptional<z.ZodString>;
    category: z.ZodOptional<z.ZodString>;
    url: z.ZodString;
    cashbackRate: z.ZodNumber;
    active: z.ZodDefault<z.ZodBoolean>;
    tags: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
}, "strip", z.ZodTypeAny, {
    merchantId: string;
    title: string;
    url: string;
    cashbackRate: number;
    active: boolean;
    description?: string | undefined;
    category?: string | undefined;
    tags?: string[] | undefined;
}, {
    merchantId: string;
    title: string;
    url: string;
    cashbackRate: number;
    description?: string | undefined;
    category?: string | undefined;
    active?: boolean | undefined;
    tags?: string[] | undefined;
}>;
export type SignupPayload = z.infer<typeof SignupSchema>;
export type LoginPayload = z.infer<typeof LoginSchema>;
