import { authMiddleware } from "../middlewares/auth.middleware.js";
import { requireSelf } from "../middlewares/requireSelf.middleware.js";
import { Router } from "express";
import { PostCommentController } from "../controllers/postComment.controller.js";


const postCommentsRouter = Router();

postCommentsRouter.use(authMiddleware);

postCommentsRouter.post('/', requireSelf(), PostCommentController.create);
postCommentsRouter.delete('/:id', PostCommentController.delete);
postCommentsRouter.get('/:id', PostCommentController.findById);
postCommentsRouter.get('/post/:postId', PostCommentController.findByPostId);


export default postCommentsRouter;