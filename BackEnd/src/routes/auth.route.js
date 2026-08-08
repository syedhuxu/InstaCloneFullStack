const express = require("express");
const authRouter = express.Router();
const authController = require("../controllers/auth.controller");
const identifyUserMiddleware = require("../middleware/auth.middleware");

authRouter.post("/register", authController.registerController);

authRouter.post("/login", authController.loginController);

authRouter.get(
  "/get-me",
  identifyUserMiddleware,
  authController.getMeController,
);
module.exports = authRouter;
