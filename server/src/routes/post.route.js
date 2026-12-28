import { authMiddleware } from "../middlewares/auth.middleware.js";
import { requireSelf } from "../middlewares/requireSelf.middleware.js";
import { Router } from "express";
import { PostController } from "../controllers/post.controller.js";
import { uploadImage } from "../middlewares/upload.middleware.js";

const postsRouter = Router();

postsRouter.use(authMiddleware);

postsRouter.post('/', uploadImage, requireSelf(), PostController.create);
postsRouter.get('/:postId', PostController.findById);
postsRouter.get('/user/:userId', PostController.findByUserId);
postsRouter.get('/', PostController.findAll);
postsRouter.get('/feed/:userId', requireSelf(), PostController.getFeed);
postsRouter.delete('/:postId/user/:userId', requireSelf(), PostController.deleteById);

export default postsRouter;