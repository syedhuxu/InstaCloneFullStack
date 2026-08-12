const express = require("express");
const userController = require("../controllers/user.controller");
const identifyUser = require("../middleware/auth.middleware");

const userRouter = express.Router();

/**
 * @route POST /api/users/follow/:userid
 * @description Follow a user
 * @access Private
 */
userRouter.post(
  "/follow/:username",
  identifyUser,
  userController.followUserController,
);

/**
 * @route POST /api/users/unfollow/:userid
 * @description Unfollow a user
 * @access Private
 */
userRouter.post(
  "/unfollow/:username",
  identifyUser,
  userController.unfollowUserController,
);

userRouter.get(
  "/follow/requests",
  identifyUser,
  userController.checkFollowRequestsController,
);

userRouter.patch(
  "/follow/:username/accept",
  identifyUser,
  userController.acceptFollowRequestController,
);

userRouter.patch(
  "/follow/:username/reject",
  identifyUser,
  userController.rejectFollowRequestController,
);

userRouter.get("/followers/get", identifyUser, userController.getAllFollowers);
module.exports = userRouter;
