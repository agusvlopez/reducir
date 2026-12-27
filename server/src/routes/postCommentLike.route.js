import { authMiddleware } from "../middlewares/auth.middleware.js";
import { requireSelf } from "../middlewares/requireSelf.middleware.js";
import { Router } from "express";
import { PostCommentLikeController } from "../controllers/postCommentLike.controller.js";


const postCommentLikesRouter = Router();

postCommentLikesRouter.use(authMiddleware);

// Dar/quitar like
postCommentLikesRouter.post('/:commentId/like', PostCommentLikeController.toggleLike);

// Verificar si el user dio like y cantidad total de likes del post
postCommentLikesRouter.get('/:commentId/like/status', PostCommentLikeController.getLikeStatus);


export default postCommentLikesRouter;