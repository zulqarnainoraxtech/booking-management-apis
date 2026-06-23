import { z } from 'zod';

export const createServiceSchema = z.object({
  body: z.object({
    name: z.string({
      required_error: 'Name is required',
    }).trim().min(1, 'Name cannot be empty'),
    description: z.string({
      required_error: 'Description is required',
    }).trim().min(1, 'Description cannot be empty'),
    price: z.number({
      required_error: 'Price is required',
    }).nonnegative('Price must be a non-negative number'),
    durationInMinutes: z.number({
      required_error: 'Duration in minutes is required',
    }).int('Duration must be an integer').positive('Duration must be a positive number'),
  }),
});

export const updateServiceSchema = z.object({
  body: z.object({
    name: z.string().trim().min(1, 'Name cannot be empty').optional(),
    description: z.string().trim().min(1, 'Description cannot be empty').optional(),
    price: z.number().nonnegative('Price must be a non-negative number').optional(),
    durationInMinutes: z.number().int('Duration must be an integer').positive('Duration must be a positive number').optional(),
  }),
});
