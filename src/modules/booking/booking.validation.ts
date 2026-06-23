import { z } from 'zod';
import { BookingStatus } from '@prisma/client';

export const createBookingSchema = z.object({
  body: z.object({
    userId: z.string({
      required_error: 'userId is required',
    }).uuid('Invalid user UUID'),
    serviceId: z.string({
      required_error: 'serviceId is required',
    }).uuid('Invalid service UUID'),
    bookingDate: z.string({
      required_error: 'bookingDate is required',
    }).datetime({ message: 'Invalid ISO 8601 datetime format' }),
  }),
});

export const updateBookingStatusSchema = z.object({
  body: z.object({
    status: z.nativeEnum(BookingStatus, {
      required_error: 'status is required',
      invalid_type_error: 'Invalid booking status',
    }),
  }),
});
