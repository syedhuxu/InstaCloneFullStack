const express = require("express");
const postRouter = express.Router();
const postController = require("../controllers/post.controller");
const multer = require("multer");
const upload = multer({ storage: multer.memoryStorage() });
const identifyUserMiddleware = require("../middleware/auth.middleware");

postRouter.post(
  "/",
  identifyUserMiddleware,
  upload.single("image"),
  postController.createPostController,
);

postRouter.get("/", identifyUserMiddleware, postController.getPostController);
postRouter.get(
  "/details/:postId",
  identifyUserMiddleware,
  postController.getPostDetailsController,
);

postRouter.post(
  "/like/:postId",
  identifyUserMiddleware,
  postController.likePostController,
);

postRouter.post(
  "/unlike/:postId",
  identifyUserMiddleware,
  postController.unlikePostController,
);

postRouter.get(
  "/feed",
  identifyUserMiddleware,
  postController.getFeedController,
);

module.exports = postRouter;
