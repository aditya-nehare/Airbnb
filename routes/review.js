import express from "express";
import * as reviewController from "../controllers/review.js";
import { isLoggedIn, isReviewAuthor, validateReview } from "../middleware.js";

const router = express.Router({ mergeParams: true });

router.post(
  "/",
  isLoggedIn,
  validateReview,
  reviewController.addReview
);

router.delete(
  "/:reviewid",
  isLoggedIn,
  isReviewAuthor,
  reviewController.deleteReview
);

export default router;
