import { z } from 'zod';

export const createUserSchema = z.object({
  body: z.object({
    name: z.string({
      required_error: 'Name is required',
    }).trim().min(1, 'Name cannot be empty'),
    email: z.string({
      required_error: 'Email is required',
    }).email('Invalid email address'),
  }),
});

export const updateUserSchema = z.object({
  body: z.object({
    name: z.string().trim().min(1, 'Name cannot be empty').optional(),
    email: z.string().email('Invalid email address').optional(),
  }),
});
