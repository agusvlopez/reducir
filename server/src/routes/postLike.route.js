import { authMiddleware } from "../middlewares/auth.middleware.js";
import { requireSelf } from "../middlewares/requireSelf.middleware.js";
import { Router } from "express";
import { PostLikeController } from "../controllers/postLike.controller.js";

const postLikesRouter = Router();

postLikesRouter.use(authMiddleware);

postLikesRouter.post('/', requireSelf(), PostLikeController.create);
postLikesRouter.get('/user/:userId', requireSelf(), PostLikeController.findByUserId);
postLikesRouter.get('/post/:postId', PostLikeController.findByPostId);
postLikesRouter.delete('/user/:userId/post/:postId', requireSelf(), PostLikeController.deleteByPostAndUser);
postLikesRouter.patch('/toggle/post/:postId/user/:userId', requireSelf(), PostLikeController.toggleLike);
postLikesRouter.get('/exists/post/:postId/user/:userId', requireSelf(), PostLikeController.existsLike);
postLikesRouter.get('/user/:userId/liked', requireSelf(), PostLikeController.getPostLikedByUserId);

export default postLikesRouter;