import express from "express";
import multer from "multer";
import { storage } from "../cloudConfig.js";
import * as listingController from "../controllers/listing.js";
import { isLoggedIn, isOwner, validateListing } from "../middleware.js";

const router = express.Router();
const upload = multer({ storage });

router.get("/", listingController.index);
router.get("/new", isLoggedIn, listingController.renderNewForm);

router.post(
  "/",
  isLoggedIn,
  upload.single("image"),
  validateListing,
  listingController.createListing
);

router.get("/:id", listingController.show);

router.get(
  "/:id/edit",
  isLoggedIn,
  isOwner,
  listingController.renderEditForm
);

router.patch(
  "/:id",
  isLoggedIn,
  isOwner,
  upload.single("image"),
  validateListing,
  listingController.updateListing
);

router.delete(
  "/:id",
  isLoggedIn,
  isOwner,
  listingController.deleteListing
);

export default router;
