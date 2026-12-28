import { authMiddleware } from "../middlewares/auth.middleware.js";
import { requireSelf } from "../middlewares/requireSelf.middleware.js";
import { Router } from "express";
import { UserController } from "../controllers/user.controller.js";
import { uploadImage } from "../middlewares/upload.middleware.js";

const usersRouter = Router();

// Rutas públicas
usersRouter.post('/', uploadImage, UserController.create);
usersRouter.post('/login', UserController.login);
usersRouter.post('/logout', UserController.logout);

// A partir de acá se requiere sesión
usersRouter.use(authMiddleware);

usersRouter.patch('/carbon', requireSelf(), UserController.createCarbon);
usersRouter.patch('/toggle-favorite-action', requireSelf(), UserController.toggleFavoriteAction);
usersRouter.get('/:userId/favorite-actions/:actionId', requireSelf(), UserController.checkFavoriteAction);
usersRouter.get('/:userId/favorite-actions', UserController.getSavedActions); // se ve en perfiles ajenos
usersRouter.get('/:userId/achieved-actions', requireSelf(), UserController.getAchievedActions);
usersRouter.get('/:userId', UserController.findById);

usersRouter.patch('/add-action-to-achieved', requireSelf(), UserController.upsertActionProgress);
usersRouter.get('/check-action-progress/:userId/:actionId', requireSelf(), UserController.checkActionProgress);

usersRouter.patch('/:userId/achieved-actions/:actionId/progress', requireSelf(), UserController.updateActionProgress);
usersRouter.patch('/add-achieved-action', requireSelf(), UserController.addAchievedAction);
usersRouter.get('/:userId/achieved-actions/:actionId', requireSelf(), UserController.checkAchievedAction);
usersRouter.get('/:userId/carbon', requireSelf(), UserController.checkCarbon);
usersRouter.patch('/set-carbon-goal', requireSelf(), UserController.setCarbonGoal);
usersRouter.patch('/:userId', uploadImage, requireSelf(), UserController.update);
usersRouter.get('/suggested-users/:userId', requireSelf(), UserController.getSuggestedUsers);
usersRouter.delete('/:userId', requireSelf(), UserController.deleteAccount);

export default usersRouter;
