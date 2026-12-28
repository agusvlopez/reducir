import { authMiddleware } from "../middlewares/auth.middleware.js";
import { requireSelf } from "../middlewares/requireSelf.middleware.js";
import { Router } from "express";
import { FollowController } from "../controllers/follow.controller.js";

const followRouter = Router();

followRouter.use(authMiddleware);

followRouter.post('/', requireSelf('followerId'), FollowController.followUser);
followRouter.delete('/', requireSelf('followerId'), FollowController.unfollowUser);
followRouter.get('/counts/:userId', FollowController.getFollowCounts);
followRouter.get('/is-following/:followerId/:followingId', FollowController.isFollowing);
followRouter.get('/followers/:userId', FollowController.getFollowers);
followRouter.get('/following/:userId', FollowController.getFollowing);


export default followRouter;