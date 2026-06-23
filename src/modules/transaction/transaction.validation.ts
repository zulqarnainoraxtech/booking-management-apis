import { z } from 'zod';
import { TransactionStatus } from '@prisma/client';

export const updateTransactionStatusSchema = z.object({
  body: z.object({
    status: z.nativeEnum(TransactionStatus, {
      required_error: 'status is required',
      invalid_type_error: 'Invalid transaction status',
    }),
  }),
});
