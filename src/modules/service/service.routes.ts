import { Router } from 'express';
import validate from '../../middlewares/validate';
import { createServiceSchema, updateServiceSchema } from './service.validation';
import * as ServiceController from './service.controller';

const router = Router();

router.route('/')
  .post(validate(createServiceSchema), ServiceController.createService)
  .get(ServiceController.getAllServices);

router.route('/:id')
  .get(ServiceController.getServiceById)
  .patch(validate(updateServiceSchema), ServiceController.updateService)
  .delete(ServiceController.deleteService);

export const serviceRoutes = router;
export default serviceRoutes;
