import { Router } from 'express';
import validate from '../../middlewares/validate';
import { createBookingSchema, updateBookingStatusSchema } from './booking.validation';
import * as BookingController from './booking.controller';

const router = Router();

router.route('/')
  .post(validate(createBookingSchema), BookingController.createBooking)
  .get(BookingController.getAllBookings);

router.route('/:id')
  .get(BookingController.getBookingById);

router.route('/:id/status')
  .patch(validate(updateBookingStatusSchema), BookingController.updateBookingStatus);

router.route('/:id/cancel')
  .patch(BookingController.cancelBooking);

export const bookingRoutes = router;
export default bookingRoutes;
