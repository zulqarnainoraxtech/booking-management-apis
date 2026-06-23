import { Router } from 'express';
import validate from '../../middlewares/validate';
import { createUserSchema, updateUserSchema } from './user.validation';
import * as UserController from './user.controller';

const router = Router();

router.route('/')
  .post(validate(createUserSchema), UserController.createUser)
  .get(UserController.getAllUsers);

router.route('/:id')
  .get(UserController.getUserById)
  .patch(validate(updateUserSchema), UserController.updateUser)
  .delete(UserController.deleteUser);

export const userRoutes = router;
export default userRoutes;
