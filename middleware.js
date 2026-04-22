import Listing from "./models/listing.js";
import Review from "./models/review.js";
import { listingSchema, reviewSchema } from "./schema.js";
import ExpressError from "./utils/ExpressError.js";

const validateListing = (req, res, next) => {
  const { error } = listingSchema.validate(req.body);
  if (error) {
    const msg = error.details.map((el) => el.message).join(",");
    throw new ExpressError(msg, 400);
  }
  next();
};

const validateReview = (req, res, next) => {
  const { error } = reviewSchema.validate(req.body);
  if (error) {
    const msg = error.details.map((el) => el.message).join(",");
    throw new ExpressError(msg, 400);
  }
  next();
};

const isLoggedIn = (req, res, next) => {
  if (!req.isAuthenticated()) {
    req.session.redirectUrl = req.originalUrl;
    req.flash("error", "You must be logged in");
    return res.redirect("/login");
  }
  next();
};

const isOwner = async (req, res, next) => {
  const { id } = req.params;
  const listing = await Listing.findById(id);
  if (!listing) {
    req.flash("error", "Listing not found");
    return res.redirect("/listings");
  }
  if (!listing.owner || !listing.owner.equals(req.user._id)) {
    req.flash("error", "You don't have permission");
    return res.redirect(`/listings/${id}`);
  }
  next();
};

const isReviewAuthor = async (req, res, next) => {
  const { reviewid } = req.params;
  const review = await Review.findById(reviewid);
  if (!review) {
    req.flash("error", "Review not found");
    return res.redirect("back");
  }
  if (!review.author || !review.author.equals(req.user._id)) {
    req.flash("error", "Not allowed");
    return res.redirect("back");
  }
  next();
};

const fileFilter = (req, file, cb) => {
  if (file.mimetype.startsWith("image/")) {
    cb(null, true);
  } else {
    cb(new Error("Only images allowed"), false);
  }
};

export { isLoggedIn, isOwner, isReviewAuthor, validateListing, validateReview, fileFilter };
