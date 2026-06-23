import { Router } from 'express';
import validate from '../../middlewares/validate';
import { updateTransactionStatusSchema } from './transaction.validation';
import * as TransactionController from './transaction.controller';

const router = Router();

router.route('/')
  .get(TransactionController.getAllTransactions);

router.route('/:id')
  .get(TransactionController.getTransactionById);

router.route('/:id/status')
  .patch(validate(updateTransactionStatusSchema), TransactionController.updateTransactionStatus);

export const transactionRoutes = router;
export default transactionRoutes;
