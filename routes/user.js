import express from "express";
import passport from "passport";
import * as userController from "../controllers/user.js";

const router = express.Router();

router.get("/signup", userController.renderSignup);
router.post("/signup", userController.signup);

router.get("/login", userController.renderLogin);

router.post(
  "/login",
  passport.authenticate("local", {
    failureRedirect: "/login",
    failureFlash: true,
  }),
  userController.login
);

router.post("/logout", userController.logout);

export default router;
