import { z } from 'zod';

export const phoneSchema = z
.string()
.trim()
.regex(/^09\d{9}$/u, 'Phone must start with 09 and be 11 digits');

export const loginSchema = z.object({
phone: phoneSchema
});

export type LoginValues = z.infer<typeof loginSchema>