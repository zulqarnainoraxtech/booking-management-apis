import { ErrorRequestHandler } from 'express';
import { ZodError } from 'zod';
import { Prisma } from '@prisma/client';
import AppError from '../utils/AppError';
import env from '../config/env';

export const errorHandler: ErrorRequestHandler = (err, req, res, next) => {
  let statusCode = err.statusCode || 500;
  let message = err.message || 'Internal Server Error';
  let errors: any = null;

  // Handle Zod Validation Errors
  if (err instanceof ZodError) {
    statusCode = 400;
    message = 'Validation Error';
    errors = err.errors.map((e) => ({
      field: e.path.join('.'),
      message: e.message,
    }));
  }

  // Handle Prisma Known Request Errors
  else if (err instanceof Prisma.PrismaClientKnownRequestError) {
    // P2002: Unique constraint failed
    if (err.code === 'P2002') {
      statusCode = 400;
      const target = (err.meta?.target as string[])?.join(', ') || 'field';
      message = `Duplicate field value: ${target}. Must be unique.`;
    }
    // P2003: Foreign key constraint failed
    else if (err.code === 'P2003') {
      statusCode = 400;
      message = `Invalid reference: foreign key constraint failed.`;
    }
    // P2025: Record not found
    else if (err.code === 'P2025') {
      statusCode = 404;
      message = (err.meta?.cause as string) || 'Record not found';
    }
  }

  // Handle standard prisma validation/parse errors or DB connection issues
  else if (err instanceof Prisma.PrismaClientValidationError) {
    statusCode = 400;
    message = 'Database validation error. Check your payload fields.';
  }

  // Send Error Response
  res.status(statusCode).json({
    success: false,
    message,
    ...(errors && { errors }),
    ...(env.NODE_ENV === 'development' && { stack: err.stack }),
  });
};

export default errorHandler;
