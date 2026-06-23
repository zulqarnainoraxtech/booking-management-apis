import { Request, Response } from 'express';
import catchAsync from '../../utils/catchAsync';
import sendResponse from '../../utils/sendResponse';
import * as TransactionService from './transaction.service';

export const getAllTransactions = catchAsync(async (req: Request, res: Response) => {
  const result = await TransactionService.getAllTransactions(req.query);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Transactions retrieved successfully',
    meta: result.meta,
    data: result.data,
  });
});

export const getTransactionById = catchAsync(async (req: Request, res: Response) => {
  const result = await TransactionService.getTransactionById(req.params.id as string);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Transaction retrieved successfully',
    data: result,
  });
});

export const updateTransactionStatus = catchAsync(async (req: Request, res: Response) => {
  const result = await TransactionService.updateTransactionStatus(req.params.id as string, req.body.status);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Transaction status updated successfully',
    data: result,
  });
});
