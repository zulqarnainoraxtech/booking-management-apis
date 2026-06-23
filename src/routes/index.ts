import { Router } from 'express';
import { userRoutes } from '../modules/user/user.routes';
import { serviceRoutes } from '../modules/service/service.routes';
import { bookingRoutes } from '../modules/booking/booking.routes';
import { transactionRoutes } from '../modules/transaction/transaction.routes';

const router = Router();

router.use('/users', userRoutes);
router.use('/services', serviceRoutes);
router.use('/bookings', bookingRoutes);
router.use('/transactions', transactionRoutes);

export const routes = router;
export default routes;
